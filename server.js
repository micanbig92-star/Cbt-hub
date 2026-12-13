const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const os = require("os");
const {
  checkSupabaseConnection,
  supabaseRequest
} = require("./supabase-live");
const app = express();
app.set("trust proxy", 1);

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
function makeId(prefix = "id") {
  return `${prefix}_${crypto.randomUUID()}`;
}
fs.mkdirSync(DATA_DIR, { recursive: true });

const blankDB = () => ({
  users: [],
  schools: [],
  questions: [],
  exams: [],
  certificates: [],
  timetable: [],
  attempts: [],
  settings: {
    schoolName: "MICAN CBT HUB",
    schoolLogo: "",
    primaryColor: "#2563eb",
    academicSession: "",
    term: "",
    gradingScale: [
      { grade: "A", min: 70, max: 100 },
      { grade: "B", min: 60, max: 69 },
      { grade: "C", min: 50, max: 59 },
      { grade: "D", min: 45, max: 49 },
      { grade: "E", min: 40, max: 44 },
      { grade: "F", min: 0, max: 39 }
    ]
  }
});

let db;

try {
  db = { ...blankDB(), ...JSON.parse(fs.readFileSync(DB_FILE, "utf8")) };
} catch {
  db = blankDB();
}
// Add missing schools list without replacing saved records.
db.schools = Array.isArray(db.schools) ? db.schools : [];
// Add missing school settings without replacing saved records.

let dbWriteQueue = Promise.resolve();
let dbWriteError = null;
let dbWriteVersion = 0;

function save() {
  // Always save locally first for offline operation.
  const temp = DB_FILE + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(db, null, 2));
  fs.renameSync(temp, DB_FILE);

  // Capture this exact database version.
  const snapshot = JSON.parse(JSON.stringify(db));
  dbWriteVersion++;

  // Recover from an earlier failure before trying the next save.
  const write = dbWriteQueue
    .catch(() => {})
    .then(() =>
      supabaseRequest(
        "app_state?on_conflict=id",
        "POST",
        [{ id: "primary", payload: snapshot }],
        { Prefer: "resolution=merge-duplicates,return=minimal" }
      )
    );

  dbWriteQueue = write.then(
    () => {
      dbWriteError = null;
    },
    error => {
      dbWriteError = error;
      throw error;
    }
  );

  return dbWriteQueue;
}
    

// Shuffle questions randomly using Fisher-Yates.
function shuffleArray(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}


function currentUser(req) {
  if (!req.session || !req.session.uid) return null;
  return db.users.find(user => user.id === req.session.uid) || null;
}

function safeUser(user) {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    className: user.className || "",
    schoolId: user.schoolId || null,
    schoolName: user.schoolName || "",
    approved: user.approved !== false,
    canManageQuestions: !!user.canManageQuestions
  };
}

function requireLogin(req, res, next) {
  if (!currentUser(req)) {
    return res.status(401).json({ error: "Please sign in." });
  }
  next();
}

function requireAdmin(req, res, next) {
  const user = currentUser(req);

  if (!user) {
    return res.status(401).json({ error: "Please sign in." });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ error: "Main administrator access only." });
  }

  next();
}

function requireSchoolAdmin(req, res, next) {
  const user = currentUser(req);

  if (!user) {
    return res.status(401).json({ error: "Please sign in." });
  }

  if (user.role !== "school_admin" || user.approved === false) {
    return res.status(403).json({ error: "Approved school administrator access required." });
  }

  next();
}

function requireStaff(req, res, next) {
  const user = currentUser(req);

  if (!user) {
    return res.status(401).json({ error: "Please sign in." });
  }

  if (
    !["admin", "school_admin", "teacher"].includes(user.role) ||
    user.approved === false
  ) {
    return res.status(403).json({ error: "Approved staff access required." });
  }

  next();
}

function requireQuestionPermission(req, res, next) {
  const user = currentUser(req);

  if (!user) {
    return res.status(401).json({ error: "Please sign in." });
  }

  if (
    user.role === "admin" ||
    user.role === "school_admin" ||
    (
      user.role === "teacher" &&
      user.approved !== false &&
      user.canManageQuestions === true
    )
  ) {
    return next();
  }

  return res.status(403).json({
    error: "You do not have permission to manage questions."
  });
}


app.use(express.json({ limit: "8mb" }));

app.use(session({
  name: "cbthub.sid",
  secret: process.env.SESSION_SECRET || "replace-this-with-a-long-random-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 12 * 60 * 60 * 1000
  }
}));
app.get("/api/supabase/status", requireAdmin, async (req, res) => {
  try {
    const result = await checkSupabaseConnection();
    res.status(result.connected ? 200 : 503).json(result);
  } catch {
    res.status(503).json({
      configured: false,
      connected: false,
      reason: "connection_check_failed"
    });
  }
});
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
  const user = currentUser(req);
  res.json({
    setup: !db.users.some(u => u.role === "admin"),
    user: user ? safeUser(user) : null
  });
});

// PUBLIC SCHOOL BRANDING - display information only
app.get("/api/school-branding", (req, res) => {
  res.json({
    schoolName: db.settings.schoolName,
    primaryColor: db.settings.primaryColor,
    academicSession: db.settings.academicSession,
    term: db.settings.term,
    schoolLogo: db.settings.schoolLogo || ""
  });
});

// First administrator setup. Only works while no administrator exists.
app.post("/api/setup", async (req, res) => {
  if (db.users.some(u => u.role === "admin")) {
    return res.status(409).json({ error: "Administrator already exists." });
  }

  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  if (username.length < 3 || password.length < 10) {
    return res.status(400).json({
      error: "Username must be at least 3 characters and password at least 10."
    });
  }

  if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: "Username already exists." });
  }

  const user = {
    id: makeId("u"),
    username,
    passwordHash: await bcrypt.hash(password, 12),
    role: "admin",
    approved: true,
    canManageQuestions: true,
    className: ""
  };

  db.users.push(user);
  save();

  req.session.uid = user.id;
  req.session.save(err => {
    if (err) return res.status(500).json({ error: "Could not create session." });
    res.json({ user: safeUser(user) });
  });
});
// PUBLIC SCHOOL REGISTRATION - MAIN ADMIN APPROVAL REQUIRED
app.post("/api/schools/register", async (req, res) => {
  const schoolName = String(req.body.schoolName || "").trim();
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  if (
    schoolName.length < 3 ||
    schoolName.length > 100 ||
    username.length < 3 ||
    password.length < 8
  ) {
    return res.status(400).json({
      error: "Enter a valid school name, username and password of at least 8 characters."
    });
  }

  if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: "That username is already taken." });
  }

  const schoolId = makeId("school");

  const school = {
    id: schoolId,
    name: schoolName,
    adminUsername: username,
    approvalStatus: "pending",
    createdAt: new Date().toISOString()
  };

  const user = {
    id: makeId("u"),
    username,
    passwordHash: await bcrypt.hash(password, 12),
    role: "school_admin",
    schoolId,
    schoolName,
    approved: false,
    canManageQuestions: false,
    className: ""
  };

  db.schools.push(school);
  db.users.push(user);

  try {
    save();
    res.status(201).json({
      ok: true,
      message: "School registration received. Await Main Administrator approval."
    });
  } catch (error) {
    db.schools = db.schools.filter(s => s.id !== schoolId);
    db.users = db.users.filter(u => u.id !== user.id);
    console.error("School registration failed:", error);
    res.status(500).json({ error: "Could not save school registration." });
  }
});
// Public student registration. The role is assigned by the server,
// never accepted from the browser.
app.post("/api/student/register", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  const className = String(req.body.className || "").trim();

  if (username.length < 3 || password.length < 8) {
    return res.status(400).json({
      error: "Username must be at least 3 characters and password at least 8."
    });
  }

  if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: "That username is already taken." });
  }

  const user = {
    id: makeId("u"),
    username,
    passwordHash: await bcrypt.hash(password, 12),
    role: "student",
    approved: true,
    canManageQuestions: false,
    className
  };

  db.users.push(user);
  save();

  req.session.uid = user.id;
  req.session.save(err => {
    if (err) return res.status(500).json({ error: "Could not create session." });
    res.status(201).json({ user: safeUser(user) });
  });
});

app.post("/api/login", async (req, res) => {
  const username = String(req.body.username || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  const user = db.users.find(u => u.username.toLowerCase() === username);

  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: "Incorrect username or password." });
  }

  if (user.approved === false) {
    return res.status(403).json({ error: "Your account is awaiting approval." });
  }

  req.session.uid = user.id;
  req.session.save(err => {
    if (err) return res.status(500).json({ error: "Could not create session." });
    res.json({ user: safeUser(user) });
  });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: "Could not sign out." });
    res.clearCookie("cbthub.sid");
    res.json({ ok: true });
  });
});

// Admin account management
// MAIN ADMINISTRATOR - VIEW AND APPROVE SCHOOL REGISTRATIONS

app.get("/api/schools", requireAdmin, (req, res) => {
  res.json(
    (db.schools || []).map(school => ({
      id: school.id,
      name: school.name,
      adminUsername: school.adminUsername,
      approvalStatus: school.approvalStatus,
      createdAt: school.createdAt
    }))
  );
});

app.patch("/api/schools/:id/approval", requireAdmin, (req, res) => {
  const school = (db.schools || []).find(s => s.id === req.params.id);

  if (!school) {
    return res.status(404).json({ error: "School not found." });
  }

  const status = String(req.body.status || "").toLowerCase();

  if (!["approved", "rejected", "pending"].includes(status)) {
    return res.status(400).json({ error: "Invalid approval status." });
  }

  school.approvalStatus = status;

  const schoolAdmin = db.users.find(
    u => u.schoolId === school.id && u.role === "school_admin"
  );

  if (schoolAdmin) {
    schoolAdmin.approved = status === "approved";
  }

  try {
    save();
    res.json({
      ok: true,
      message: `School ${status}.`,
      school: {
        id: school.id,
        name: school.name,
        approvalStatus: school.approvalStatus
      }
    });
  } catch (error) {
    console.error("School approval update failed:", error);
    res.status(500).json({ error: "Could not update school approval." });
  }
});
// SCHOOL CUSTOMIZATION - ADMIN ONLY
app.get("/api/school-settings", requireAdmin, (req, res) => {
  res.json(db.settings);
});

app.put("/api/school-settings", requireAdmin, (req, res) => {
  const body = req.body || {};

  const schoolName = String(body.schoolName || "").trim();
  const primaryColor = String(body.primaryColor || "").trim();
  const academicSession = String(body.academicSession || "").trim();
  const term = String(body.term || "").trim();
  const schoolLogo = String(body.schoolLogo || "");

  if (!schoolName || schoolName.length > 100) {
    return res.status(400).json({
      error: "School name is required and must not exceed 100 characters."
    });
  }

  if (!/^#[0-9a-fA-F]{6}$/.test(primaryColor)) {
    return res.status(400).json({ error: "Invalid school colour." });
  }

  if (academicSession.length > 30 || term.length > 30) {
    return res.status(400).json({ error: "Session or term is too long." });
  }

  if (schoolLogo.length > 2 * 1024 * 1024) {
    return res.status(400).json({ error: "Logo data is too large." });
  }

  if (schoolLogo && !/^data:image\/(png|jpeg|webp);base64,/i.test(schoolLogo)) {
    return res.status(400).json({ error: "Upload a PNG, JPG or WebP image." });
  }

  db.settings = {
    ...db.settings,
    schoolName,
    schoolLogo,
    primaryColor,
    academicSession,
    term
  };

  try {
    save();
    res.json({ ok: true, settings: db.settings });
  } catch (error) {
    console.error("School settings save failed:", error);
    res.status(500).json({ error: "Could not save school settings." });
  }
});
// SCHOOL ADMINISTRATOR - MANAGE ONLY THEIR OWN SCHOOL ACCOUNTS

app.get("/api/school-admin/users", requireSchoolAdmin, (req, res) => {
  const schoolId = currentUser(req).schoolId;

  const users = db.users.filter(user =>
    user.schoolId === schoolId &&
    ["student", "teacher"].includes(user.role)
  );

  res.json(users.map(safeUser));
});

app.post("/api/school-admin/users", requireSchoolAdmin, async (req, res) => {
  const admin = currentUser(req);
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  const role = String(req.body.role || "");
  const className = String(req.body.className || "").trim();

  if (
    username.length < 3 ||
    password.length < 8 ||
    !["student", "teacher"].includes(role)
  ) {
    return res.status(400).json({
      error: "Enter a valid username, password and account role."
    });
  }

  if (db.users.some(user =>
    user.username.toLowerCase() === username.toLowerCase()
  )) {
    return res.status(409).json({
      error: "That username is already taken."
    });
  }

  const school = (db.schools || []).find(s =>
    s.id === admin.schoolId &&
    s.approvalStatus === "approved"
  );

  if (!school) {
    return res.status(403).json({
      error: "Your school is not approved."
    });
  }

  const user = {
    id: makeId("u"),
    username,
    passwordHash: await bcrypt.hash(password, 12),
    role,
    schoolId: school.id,
    schoolName: school.name,
    approved: true,
    canManageQuestions: false,
    className
  };

  db.users.push(user);
  save();

  res.status(201).json({ user: safeUser(user) });
});

app.patch("/api/school-admin/users/:id", requireSchoolAdmin, (req, res) => {
  const admin = currentUser(req);

  const user = db.users.find(u =>
    u.id === req.params.id &&
    u.schoolId === admin.schoolId &&
    ["student", "teacher"].includes(u.role)
  );

  if (!user) {
    return res.status(404).json({ error: "School account not found." });
  }

  if (typeof req.body.approved === "boolean") {
    user.approved = req.body.approved;
  }

  if (typeof req.body.className === "string") {
    user.className = req.body.className.trim();
  }

  if (
    user.role === "teacher" &&
    typeof req.body.canManageQuestions === "boolean"
  ) {
    user.canManageQuestions = req.body.canManageQuestions;
  }

  save();
  res.json({ user: safeUser(user) });
});

app.delete("/api/school-admin/users/:id", requireSchoolAdmin, (req, res) => {
  const admin = currentUser(req);

  const user = db.users.find(u =>
    u.id === req.params.id &&
    u.schoolId === admin.schoolId &&
    ["student", "teacher"].includes(u.role)
  );

  if (!user) {
    return res.status(404).json({ error: "School account not found." });
  }

  db.users = db.users.filter(u => u.id !== user.id);
  save();

  res.json({ ok: true });
});
app.get("/api/users", requireAdmin, (req, res) => {
  res.json(db.users.map(safeUser));
});

app.post("/api/users", requireAdmin, async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  const role = req.body.role;

  if (
    username.length < 3 ||
    password.length < 8 ||
    !["student", "teacher"].includes(role)
  ) {
    return res.status(400).json({ error: "Check the username, password and role." });
  }

  if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: "Username already exists." });
  }

  const user = {
    id: makeId("u"),
    username,
    passwordHash: await bcrypt.hash(password, 12),
    role,
    approved: role === "student" || req.body.approved === true,
    canManageQuestions: false,
    className: String(req.body.className || "").trim()
  };

  db.users.push(user);
  save();
  res.status(201).json({ user: safeUser(user) });
});

app.patch("/api/users/:id", requireAdmin, (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user || user.role === "admin") {
    return res.status(404).json({ error: "Account not found." });
  }

  if (typeof req.body.approved === "boolean") {
    user.approved = req.body.approved;
  }

  if (user.role === "teacher" &&
      typeof req.body.canManageQuestions === "boolean") {
    user.canManageQuestions = req.body.canManageQuestions;
  }

  save();
  res.json({ user: safeUser(user) });
});
// Delete a non-administrator account while keeping exam results.
app.delete("/api/users/:id", requireAdmin, (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);

  if (!user || user.role === "admin") {
    return res.status(404).json({ error: "Account not found." });
  }

  db.users = db.users.filter(u => u.id !== user.id);
  save();
  res.json({ ok: true });
});

// EXAMINATION CERTIFICATES
app.get("/api/certificates", requireAdmin, (req, res) => {
  res.json(db.certificates || []);
});

app.post("/api/certificates", requireAdmin, (req, res) => {
  const body = req.body || {};
  const student = db.users.find(u =>
    u.id === String(body.studentId || "") && u.role === "student"
  );

  const examination = String(body.examination || "").trim();
  const details = String(body.details || "").trim();
  const signatory = String(body.signatory || "").trim();
  const designation = String(body.designation || "").trim();
  const signatureImage = String(body.signatureImage || "");

  if (!student || !examination || !signatory || !designation) {
    return res.status(400).json({
      error: "Select a student and complete the examination and signatory details."
    });
  }

  if ([examination, details, signatory, designation].some(v => v.length > 200)) {
    return res.status(400).json({ error: "Certificate information is too long." });
  }

  if (signatureImage.length > 2 * 1024 * 1024) {
    return res.status(400).json({ error: "Signature image is too large." });
  }
  if (signatureImage && !/^data:image\/(png|jpeg|webp);base64,/i.test(signatureImage)) {
    return res.status(400).json({ error: "Signature must be a PNG, JPG or WebP image." });
  }

  const certificate = {
    id: makeId("cert"),
    studentId: student.id,
    studentName: student.username,
    className: student.className || "",
    schoolName: db.settings.schoolName || "MICAN CBT HUB",
    schoolLogo: db.settings.schoolLogo || "",
    academicSession: db.settings.academicSession || "",
    examination,
    details,
    signatory,
    designation,
    signatureImage,
    issuedAt: new Date().toISOString()
  };

  db.certificates = db.certificates || [];
  db.certificates.push(certificate);
  save();
  res.status(201).json(certificate);
});

app.delete("/api/certificates/:id", requireAdmin, (req, res) => {
  db.certificates = db.certificates || [];
  const before = db.certificates.length;
  db.certificates = db.certificates.filter(c => c.id !== req.params.id);

  if (before === db.certificates.length) {
    return res.status(404).json({ error: "Certificate not found." });
  }

  save();
  res.json({ ok: true });
});

app.get("/api/student/certificates", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (!user || user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  res.json((db.certificates || []).filter(c => c.studentId === user.id));
});

// QUESTIONS - SCHOOL DATA ISOLATION

app.get("/api/questions", requireStaff, (req, res) => {
  const user = currentUser(req);

  const questions = db.questions.filter(q => {
    if (user.role === "admin") return true;

    if (user.role === "school_admin") {
      return q.schoolId === user.schoolId;
    }

    if (user.schoolId) {
      return (
        q.schoolId === user.schoolId &&
        (user.canManageQuestions || q.owner === user.id)
      );
    }

    return user.canManageQuestions || q.owner === user.id;
  });

  res.json(questions.map(q => ({
    ...q,
    answer:
      user.role === "admin" ||
      user.role === "school_admin" ||
      user.canManageQuestions
        ? q.answer
        : undefined
  })));
});

app.post("/api/questions", requireQuestionPermission, (req, res) => {
  const user = currentUser(req);
  const text = String(req.body.text || "").trim();
  const options = req.body.options;
  const answer = Number(req.body.answer);
  const image = String(req.body.image || "");

  if (
    !text ||
    !Array.isArray(options) ||
    options.length !== 4 ||
    options.some(option => !String(option).trim()) ||
    ![0, 1, 2, 3].includes(answer)
  ) {
    return res.status(400).json({
      error: "A question, four options and a correct answer are required."
    });
  }

  if (
    image &&
    (
      !image.startsWith("data:image/png;base64,") ||
      image.length > 1800000
    )
  ) {
    return res.status(400).json({
      error: "The drawing must be a PNG image smaller than the allowed limit."
    });
  }

  const question = {
    id: makeId("q"),
    text,
    options: options.map(x => String(x).trim()),
    answer,
    subject: String(req.body.subject || "General").trim(),
    className: String(req.body.className || "").trim(),
    topic: String(req.body.topic || "").trim(),
    image,
    owner: user.id,
    schoolId: user.role === "admin" ? null : (user.schoolId || null)
  };

  db.questions.push(question);
  save();

  res.status(201).json({
    question: { ...question, answer: undefined }
  });
});

app.patch("/api/questions/:id", requireQuestionPermission, (req, res) => {
  const user = currentUser(req);
  const question = db.questions.find(q => q.id === req.params.id);

  if (!question) {
    return res.status(404).json({ error: "Question not found." });
  }

  if (user.role === "school_admin" && question.schoolId !== user.schoolId) {
    return res.status(404).json({ error: "Question not found." });
  }

  if (
    user.role === "teacher" &&
    (
      (user.schoolId && question.schoolId !== user.schoolId) ||
      question.owner !== user.id
    )
  ) {
    return res.status(403).json({
      error: "You can only edit your own questions."
    });
  }

  if (
    user.role !== "admin" &&
    user.role !== "school_admin" &&
    user.role !== "teacher"
  ) {
    return res.status(403).json({ error: "Access denied." });
  }

  if (user.role === "teacher" && question.owner !== user.id) {
    return res.status(403).json({
      error: "You can only edit your own questions."
    });
  }

  const text = String(req.body.text || "").trim();
  const options = req.body.options;
  const answer = Number(req.body.answer);
  const image = String(req.body.image || "");

  if (
    !text ||
    !Array.isArray(options) ||
    options.length !== 4 ||
    options.some(option => !String(option).trim()) ||
    ![0, 1, 2, 3].includes(answer)
  ) {
    return res.status(400).json({
      error: "Enter a question, four options and a correct answer."
    });
  }

  if (
    image &&
    (
      !image.startsWith("data:image/png;base64,") ||
      image.length > 1800000
    )
  ) {
    return res.status(400).json({
      error: "The drawing must be a PNG image within the allowed limit."
    });
  }

  question.text = text;
  question.options = options.map(option => String(option).trim());
  question.answer = answer;
  question.image = image;
  question.subject = String(req.body.subject || "General").trim();
  question.className = String(req.body.className || "").trim();
  question.topic = String(req.body.topic || "").trim();

  save();
  res.json({ ok: true, question });
});

app.delete("/api/questions/:id", requireQuestionPermission, (req, res) => {
  const user = currentUser(req);
  const question = db.questions.find(q => q.id === req.params.id);

  if (!question) {
    return res.status(404).json({ error: "Question not found." });
  }

  if (user.role === "school_admin" && question.schoolId !== user.schoolId) {
    return res.status(404).json({ error: "Question not found." });
  }

  if (
    user.role === "teacher" &&
    (
      (user.schoolId && question.schoolId !== user.schoolId) ||
      question.owner !== user.id
    )
  ) {
    return res.status(403).json({
      error: "You can only delete your own questions."
    });
  }

  if (!["admin", "school_admin", "teacher"].includes(user.role)) {
    return res.status(403).json({ error: "Access denied." });
  }

  if (user.role === "teacher" && question.owner !== user.id) {
    return res.status(403).json({
      error: "You can only delete your own questions."
    });
  }

  db.questions = db.questions.filter(q => q.id !== question.id);
  save();
  res.json({ ok: true });
});


// EXAM TIMETABLE
app.get("/api/timetable", requireAdmin, (req, res) => {
  res.json(db.timetable || []);
});

app.post("/api/timetable", requireAdmin, (req, res) => {
  const body = req.body || {};
  const className = String(body.className || "").trim();
  const subject = String(body.subject || "").trim();
  const date = String(body.date || "").trim();
  const startTime = String(body.startTime || "").trim();
  const duration = Number(body.duration);

  if (!className || !subject || !date || !startTime ||
      !Number.isInteger(duration) || duration < 1 || duration > 480) {
    return res.status(400).json({ error: "Complete all timetable fields correctly." });
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
      Number.isNaN(new Date(date + "T" + startTime).getTime())) {
    return res.status(400).json({ error: "Invalid examination date or start time." });
  }

  const item = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    className,
    subject,
    date,
    startTime,
    duration,
    createdAt: new Date().toISOString()
  };

  db.timetable = db.timetable || [];
  db.timetable.push(item);
  save();
  res.status(201).json(item);
});

app.delete("/api/timetable/:id", requireAdmin, (req, res) => {
  db.timetable = db.timetable || [];
  const before = db.timetable.length;
  db.timetable = db.timetable.filter(item => item.id !== req.params.id);

  if (db.timetable.length === before) {
    return res.status(404).json({ error: "Timetable entry not found." });
  }

  save();
  res.json({ ok: true });
});

app.get("/api/student/timetable", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (!user || user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const className = String(user.className || "").trim().toLowerCase();
  const entries = (db.timetable || [])
    .filter(item => String(item.className || "").trim().toLowerCase() === className)
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));

  res.json(entries);
});

// EXAMS - SCHOOL DATA ISOLATION

app.get("/api/exams", requireStaff, (req, res) => {
  const user = currentUser(req);

  const exams = db.exams.filter(e => {
    if (user.role === "admin") return true;

    if (user.role === "school_admin") {
      return e.schoolId === user.schoolId;
    }

    if (user.schoolId) {
      return e.schoolId === user.schoolId && e.creator === user.id;
    }

    return e.creator === user.id;
  });

  res.json(exams.map(e => ({
    id: e.id,
    title: e.title,
    code: e.code,
    className: e.className,
    expiresAt: e.expiresAt,
    duration: e.duration,
    status: e.status
  })));
});

app.post("/api/exams", requireQuestionPermission, (req, res) => {
  const user = currentUser(req);

  const questionIds = Array.isArray(req.body.questionIds)
    ? req.body.questionIds
    : [];

  const questions = questionIds
    .map(id => db.questions.find(q => q.id === id))
    .filter(Boolean);

  const title = String(req.body.title || "").trim();

  if (
    !title ||
    !questions.length ||
    questions.length !== questionIds.length
  ) {
    return res.status(400).json({
      error: "Exam title and valid questions are required."
    });
  }

  if (user.role !== "admin") {
    const belongsToSchool = questions.every(q =>
      q.schoolId === (user.schoolId || null)
    );

    if (!belongsToSchool) {
      return res.status(403).json({
        error: "You can only use questions belonging to your school."
      });
    }
  }

  let code;
  do {
    code = Math.random().toString(36).slice(2, 8).toUpperCase();
  } while (db.exams.some(e => e.code === code));

  const duration = Math.max(
    1,
    Math.min(480, Number(req.body.duration) || 60)
  );

  const expiryHours = Math.max(
    1,
    Math.min(720, Number(req.body.expiryHours) || 24)
  );

  const exam = {
    id: makeId("e"),
    title,
    code,
    className: String(req.body.className || "").trim(),
    duration,
    questionIds: questions.map(q => q.id),
    creator: user.id,
    schoolId: user.role === "admin" ? null : (user.schoolId || null),
    expiresAt: new Date(Date.now() + expiryHours * 3600000).toISOString(),
    status: "scheduled",
    running: false,
    paused: false,
    remaining: duration * 60,
    startedAt: null,
    active: [],
    alerts: []
  };

  db.exams.push(exam);
  save();

  res.status(201).json({
    exam: {
      id: exam.id,
      code: exam.code,
      expiresAt: exam.expiresAt
    }
  });
});

app.post("/api/exams/:id/control", requireStaff, (req, res) => {
  const user = currentUser(req);
  const exam = db.exams.find(e => e.id === req.params.id);

  if (!exam) {
    return res.status(404).json({ error: "Exam not found." });
  }

  if (
    user.role !== "admin" &&
    (
      user.role !== "school_admin" ||
      exam.schoolId !== user.schoolId
    )
  ) {
    return res.status(403).json({
      error: "You cannot control another school's examination."
    });
  }

  const action = req.body.action;

  if (action === "start") {
    exam.running = true;
    exam.paused = false;
    exam.status = "running";
    exam.startedAt = Date.now();
    exam.remaining = exam.duration * 60;

  } else if (action === "pause" && exam.running && !exam.paused) {
    exam.remaining = Math.max(
      0,
      exam.remaining - Math.floor((Date.now() - exam.startedAt) / 1000)
    );
    exam.paused = true;

  } else if (action === "resume" && exam.running && exam.paused) {
    exam.startedAt = Date.now();
    exam.paused = false;

  } else if (action === "end") {
    exam.running = false;
    exam.paused = true;
    exam.status = "ended";
    exam.remaining = 0;

  } else {
    return res.status(400).json({ error: "Invalid exam action." });
  }

  save();
  res.json({ ok: true });
});
// Admin: delete an ended exam without deleting its saved results.
app.delete("/api/exams/:id", requireStaff, (req, res) => {
  const user = currentUser(req);
  const exam = db.exams.find(e => e.id === req.params.id);

  if (!exam) {
    return res.status(404).json({ error: "Exam not found." });
  }

  if (
    user.role !== "admin" &&
    (user.role !== "school_admin" || exam.schoolId !== user.schoolId)
  ) {
    return res.status(403).json({
      error: "You cannot delete another school's examination."
    });
  }

  if (exam.status !== "ended") {
    return res.status(400).json({
      error: "Only ended exams can be deleted."
    });
  }

  db.exams = db.exams.filter(e => e.id !== exam.id);
  save();

  res.json({ ok: true, resultsPreserved: true });
});

// Admin: delete one student's saved result.
app.delete("/api/results/:attemptId", requireAdmin, (req, res) => {
  const attempt = db.attempts.find(a => a.id === req.params.attemptId);

  if (!attempt || !attempt.result) {
    return res.status(404).json({ error: "Result not found." });
  }

  attempt.result = null;
  save();
  res.json({ ok: true });
});

// Admin: delete all saved results for one exam.
app.delete("/api/results/exam/:examId", requireAdmin, (req, res) => {
  const matching = db.attempts.filter(
    a => a.examId === req.params.examId && a.result
  );

  if (!matching.length) {
    return res.status(404).json({ error: "No results found for this exam." });
  }

  matching.forEach(a => {
    a.result = null;
  });

  save();
  res.json({ ok: true, deleted: matching.length });
});
function examRemaining(exam) {
  if (exam.running && !exam.paused) {
    return Math.max(
      0,
      exam.remaining - Math.floor((Date.now() - exam.startedAt) / 1000)
    );
  }
  return exam.remaining;
}

app.get("/api/exams/:id/monitor", requireStaff, (req, res) => {
  const user = currentUser(req);
  const exam = db.exams.find(e => e.id === req.params.id);

  if (!exam) {
    return res.status(404).json({ error: "Exam not found." });
  }

  if (
    user.role !== "admin" &&
    (user.role !== "school_admin" || exam.schoolId !== user.schoolId)
  ) {
    return res.status(403).json({
      error: "You cannot monitor another school's examination."
    });
  }

  const students = db.users
    .filter(u => u.role === "student" && u.schoolId === exam.schoolId)
    .map(u => ({
      id: u.id,
      username: u.username
    }));

  const attempts = db.examAttempts.filter(a => a.examId === exam.id);

  res.json({
    exam: {
      id: exam.id,
      title: exam.title,
      status: exam.status,
      remaining: examRemaining(exam)
    },
    students,
    attempts,
    alerts: db.malpracticeAlerts.filter(a => a.examId === exam.id)
  });
});

app.post("/api/student/exam-alert", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const exam = db.exams.find(e => e.id === String(req.body.examId || ""));

  if (!exam || !exam.running || exam.status !== "running") {
    return res.status(404).json({ error: "Active examination not found." });
  }

  const attempt = db.attempts.find(a =>
    a.examId === exam.id &&
    a.studentId === user.id &&
    !a.submitted
  );

  if (!attempt) {
    return res.status(403).json({ error: "No active examination attempt." });
  }

  if (req.body.type !== "tab_hidden") {
    return res.status(400).json({ error: "Invalid alert type." });
  }

  exam.alerts = Array.isArray(exam.alerts) ? exam.alerts : [];

  const now = Date.now();
  const lastAlert = [...exam.alerts].reverse().find(a =>
    a.studentId === user.id && a.type === "tab_hidden"
  );

  if (lastAlert && now - Date.parse(lastAlert.occurredAt) < 2000) {
    return res.json({ ok: true, duplicate: true });
  }

  exam.alerts.push({
    id: makeId("alert"),
    studentId: user.id,
    student: user.username,
    className: user.className || "",
    type: "tab_hidden",
    occurredAt: new Date(now).toISOString()
  });

  if (exam.alerts.length > 500) {
    exam.alerts = exam.alerts.slice(-500);
  }

  save();
  res.json({ ok: true });
});

// Show the subjects available in an exam before the student starts.
app.post("/api/student/subjects", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "A student account is required." });
  }

  const code = String(req.body.code || "").trim().toUpperCase();
  const exam = db.exams.find(e => e.code === code);

  if (!exam) return res.status(404).json({ error: "Invalid exam code." });

  if (Date.now() > Date.parse(exam.expiresAt)) {
    return res.status(410).json({ error: "This exam code has expired." });
  }

  if (exam.className &&
      exam.className.toLowerCase() !== String(user.className || "").toLowerCase()) {
    return res.status(403).json({ error: "This exam is not assigned to your class." });
  }

  if (!exam.running || exam.status !== "running") {
    return res.status(403).json({ error: "The exam has not started." });
  }

  const subjects = [...new Set(
    exam.questionIds
      .map(id => db.questions.find(q => q.id === id))
      .filter(Boolean)
      .map(q => String(q.subject || "General").trim() || "General")
  )].sort();

  res.json({
    title: exam.title,
    duration: exam.duration,
    subjects
  });
});
// Student exam routes

app.post("/api/student/start", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "A student account is required." });
  }

  const code = String(req.body.code || "").trim().toUpperCase();
  const exam = db.exams.find(e => e.code === code);

  if (!exam) return res.status(404).json({ error: "Invalid exam code." });

  if (Date.now() > Date.parse(exam.expiresAt)) {
    return res.status(410).json({ error: "This exam code has expired." });
  }

  if (exam.className &&
      exam.className.toLowerCase() !== String(user.className || "").toLowerCase()) {
    return res.status(403).json({ error: "This exam is not assigned to your class." });
  }

  if (!exam.running || exam.status !== "running") {
    return res.status(403).json({ error: "The exam has not started." });
  }

  const availableSubjects = [...new Set(
    exam.questionIds
      .map(id => db.questions.find(q => q.id === id))
      .filter(Boolean)
      .map(q => String(q.subject || "General").trim() || "General")
  )];

  const requestedSubjects = Array.isArray(req.body.subjects)
    ? [...new Set(req.body.subjects.map(s => String(s).trim()).filter(Boolean))]
    : [];

  let selectedSubjects;

  if (availableSubjects.length < 4) {
    return res.status(400).json({
      error: "This exam must have at least four available subjects."
    });
  }

  if (
    requestedSubjects.length < 4 ||
    requestedSubjects.some(subject =>
      !availableSubjects.some(
        available => available.toLowerCase() === subject.toLowerCase()
      )
    )
  ) {
    return res.status(400).json({
      error: "Choose at least four available subjects."
    });
  }

  selectedSubjects = availableSubjects.filter(subject =>
    requestedSubjects.some(
      chosen => chosen.toLowerCase() === subject.toLowerCase()
    )
  );

  let attempt = db.attempts.find(
    a => a.examId === exam.id && a.studentId === user.id
  );

  if (attempt?.submitted && !attempt.retakeApproved) {
    return res.status(403).json({
      error: "You have already submitted this exam. Ask the administrator about a retake."
    });
  }

  if (attempt?.retakeApproved) {
    attempt.submitted = false;
    attempt.retakeApproved = false;
    attempt.answers = {};
    attempt.questionOrder = null;
    attempt.selectedSubjects = null;
  }

  if (!attempt) {
    attempt = {
      id: makeId("a"),
      examId: exam.id,
      studentId: user.id,
      student: user.username,
      answers: {},
      submitted: false
    };

    db.attempts.push(attempt);
  }

  const selectedIds = exam.questionIds.filter(id => {
    const question = db.questions.find(q => q.id === id);
    const subject = String(question?.subject || "General").trim() || "General";

    return selectedSubjects.some(
      chosen => chosen.toLowerCase() === subject.toLowerCase()
    );
  });

  // A student cannot change subjects after beginning the exam.
  if (
    Array.isArray(attempt.questionOrder) &&
    Array.isArray(attempt.selectedSubjects) &&
    JSON.stringify([...attempt.selectedSubjects].sort()) !==
    JSON.stringify([...selectedSubjects].sort())
  ) {
    return res.status(409).json({
      error: "You already started this exam with a different subject selection."
    });
  }

  // Save the student's randomized question order.
  if (
    !Array.isArray(attempt.questionOrder) ||
    attempt.questionOrder.length !== selectedIds.length
  ) {
    attempt.questionOrder = shuffleArray(selectedIds);
    attempt.selectedSubjects = selectedSubjects;
    attempt.answers = {};
  }

  attempt.status = "writing";
  attempt.lastSeen = new Date().toISOString();

  let activeStudent = exam.active.find(s => s.studentId === user.id);

  if (!activeStudent) {
    activeStudent = {
      studentId: user.id,
      student: user.username
    };

    exam.active.push(activeStudent);
  }

  activeStudent.status = "writing";
  activeStudent.lastSeen = attempt.lastSeen;

  const questions = attempt.questionOrder
    .map(id => db.questions.find(q => q.id === id))
    .filter(Boolean);

  save();

  res.json({
    examId: exam.id,
    title: exam.title,
    duration: exam.duration,
    remainingSeconds: examRemaining(exam),
    selectedSubjects: attempt.selectedSubjects || selectedSubjects,

    questions: questions.map(q => ({
      id: q.id,
      text: q.text,
      options: q.options,
      image: q.image || "",
      subject: String(q.subject || "General").trim() || "General"
    })),

    answers: attempt.answers
  });
});

app.post("/api/student/save", requireLogin, (req, res) => {
  const user = currentUser(req);
  if (user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const attempt = db.attempts.find(
    a => a.examId === req.body.examId && a.studentId === user.id
  );

  if (!attempt || attempt.submitted) {
    return res.status(403).json({ error: "No active attempt." });
  }

  const incoming = req.body.answers && typeof req.body.answers === "object"
    ? req.body.answers
    : {};

  attempt.answers = { ...attempt.answers, ...incoming };
  attempt.lastSeen = new Date().toISOString();

  save();
  res.json({ ok: true });
});

app.post("/api/student/submit", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const exam = db.exams.find(e => e.id === req.body.examId);

  const attempt = db.attempts.find(
    a => a.examId === req.body.examId && a.studentId === user.id
  );

  if (!exam || !attempt || attempt.submitted) {
    return res.status(409).json({
      error: "Attempt unavailable or already submitted."
    });
  }

  const incoming = req.body.answers && typeof req.body.answers === "object"
    ? req.body.answers
    : {};

  attempt.answers = { ...attempt.answers, ...incoming };

  const questionIds = Array.isArray(attempt.questionOrder)
    ? attempt.questionOrder
    : exam.questionIds;

  const questions = questionIds
    .map(id => db.questions.find(q => q.id === id))
    .filter(Boolean);

  const score = questions.filter(
    q => Number(attempt.answers[q.id]) === q.answer
  ).length;

  // Calculate each subject separately.
  const subjectScores = {};

  questions.forEach(q => {
    const subject = String(q.subject || "General").trim() || "General";

    if (!subjectScores[subject]) {
      subjectScores[subject] = {
        score: 0,
        total: 0
      };
    }

    subjectScores[subject].total++;

    if (Number(attempt.answers[q.id]) === q.answer) {
      subjectScores[subject].score++;
    }
  });

  attempt.syncStatus = "pending";
  attempt.syncedAt = null;
  attempt.submitted = true;
  attempt.status = "submitted";

  attempt.result = {
    student: user.username,
    className: user.className || "",
    exam: exam.title,
    examId: exam.id,
    score,
    total: questions.length,
    percentage: Math.round(
      score / Math.max(1, questions.length) * 100
    ),
    subjectScores,
    submittedAt: new Date().toISOString()
  };

  const activeStudent = exam.active.find(
    s => s.studentId === user.id
  );

  if (activeStudent) {
    activeStudent.status = "submitted";
  }

  save();

  res.json(attempt.result);
});
// Receive verified results from an offline CBT HUB server
app.post("/api/offline/sync-results", (req, res) => {
  const expected = process.env.OFFLINE_SYNC_SECRET;
  const supplied = req.get("x-offline-sync-secret") || "";

  if (!expected) {
    return res.status(503).json({
      error: "Offline sync is not configured."
    });
  }

  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);

  if (
    expectedBuffer.length !== suppliedBuffer.length ||
    !crypto.timingSafeEqual(expectedBuffer, suppliedBuffer)
  ) {
    return res.status(401).json({
      error: "Invalid sync authorization."
    });
  }

  const payload = req.body;

  if (
    !payload ||
    payload.format !== "cbt-hub-results-v1" ||
    !Array.isArray(payload.results) ||
    payload.results.length > 500
  ) {
    return res.status(400).json({
      error: "Invalid results package."
    });
  }

  let imported = 0;
  let duplicates = 0;
  const rejected = [];

  for (const item of payload.results) {
    if (
      !item ||
      typeof item.attemptId !== "string" ||
      typeof item.examId !== "string" ||
      typeof item.studentId !== "string" ||
      !item.answers ||
      typeof item.answers !== "object" ||
      Array.isArray(item.answers)
    ) {
      rejected.push({ attemptId: item?.attemptId || null, reason: "Invalid result data." });
      continue;
    }

    const exam = db.exams.find(e => e.id === item.examId);
    const student = db.users.find(
      u => u.id === item.studentId && u.role === "student"
    );

    if (!exam || !student) {
      rejected.push({ attemptId: item.attemptId, reason: "Exam or student not found online." });
      continue;
    }

    const existing = db.attempts.find(a => a.id === item.attemptId);

    if (existing) {
      if (
        existing.examId === item.examId &&
        existing.studentId === item.studentId &&
        existing.submitted
      ) {
        duplicates++;
      } else {
        rejected.push({ attemptId: item.attemptId, reason: "Attempt ID conflict." });
      }
      continue;
    }

    const questions = exam.questionIds
      .map(id => db.questions.find(q => q.id === id))
      .filter(Boolean);

    if (!questions.length) {
      rejected.push({ attemptId: item.attemptId, reason: "Exam has no available questions." });
      continue;
    }

    const answers = {};
    for (const question of questions) {
      const answer = item.answers[question.id];
      if ([0, 1, 2, 3].includes(Number(answer))) {
        answers[question.id] = Number(answer);
      }
    }

    const score = questions.filter(
      q => answers[q.id] === q.answer
    ).length;

    const submittedAt = new Date().toISOString();

    db.attempts.push({
      id: item.attemptId,
      examId: exam.id,
      studentId: student.id,
      student: student.username,
      answers,
      submitted: true,
      status: "submitted",
      syncStatus: "synced",
      syncedAt: submittedAt,
      result: {
        student: student.username,
        exam: exam.title,
        examId: exam.id,
        score,
        total: questions.length,
        percentage: Math.round(score / questions.length * 100),
        submittedAt
      }
    });

    imported++;
  }

  if (imported > 0) {
    save();
  }

  res.json({
    ok: true,
    imported,
    duplicates,
    rejected
  });
});

// Student report cards - latest attempt per exam
app.get("/api/student/report-cards", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const latestByExam = new Map();

  db.attempts
    .filter(a => a.studentId === user.id && a.result)
    .sort((a, b) =>
      new Date(b.result.submittedAt) - new Date(a.result.submittedAt)
    )
    .forEach(attempt => {
      if (!latestByExam.has(attempt.examId)) {
        latestByExam.set(attempt.examId, attempt);
      }
    });

  const gradingScale = Array.isArray(db.settings.gradingScale)
    ? db.settings.gradingScale
    : [];

  const getGrade = percentage => {
    const grade = gradingScale.find(g =>
      percentage >= Number(g.min) && percentage <= Number(g.max)
    );
    return grade ? grade.grade : "—";
  };

  const reports = [...latestByExam.values()].map(attempt => {
    const result = attempt.result;
    const className = String(result.className || "Class not recorded");

    const latestClassAttempts = new Map();

    db.attempts
      .filter(a =>
        a.examId === attempt.examId &&
        a.result &&
        String(a.result.className || "Class not recorded") === className
      )
      .sort((a, b) =>
        new Date(b.result.submittedAt) - new Date(a.result.submittedAt)
      )
      .forEach(a => {
        if (!latestClassAttempts.has(a.studentId)) {
          latestClassAttempts.set(a.studentId, a);
        }
      });

    const classResults = [...latestClassAttempts.values()];
    const percentage = Number(result.percentage) || 0;

    const classPosition = 1 + classResults.filter(a =>
      Number(a.result.percentage) > percentage
    ).length;

    const subjects = Object.entries(result.subjectScores || {}).map(
      ([subject, scores]) => {
        const score = Number(scores.score) || 0;
        const total = Number(scores.total) || 0;
        const subjectPercentage = Math.round(
          score / Math.max(1, total) * 100
        );

        return {
          subject,
          score,
          total,
          percentage: subjectPercentage,
          grade: getGrade(subjectPercentage)
        };
      }
    );

    return {
      ...result,
      attemptId: attempt.id,
      subjects,
      overallGrade: getGrade(percentage),
      classPosition,
      classSize: classResults.length
    };
  });

  reports.sort((a, b) =>
    new Date(b.submittedAt) - new Date(a.submittedAt)
  );

  res.json(reports);
});

// Student result history
app.get("/api/student/results", requireLogin, (req, res) => {
  const user = currentUser(req);

  if (user.role !== "student") {
    return res.status(403).json({ error: "Student account required." });
  }

  const results = db.attempts
    .filter(a => a.studentId === user.id && a.result)
    .map(a => ({ ...a.result, attemptId: a.id }));

  results.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  res.json(results);
});
// Results
app.get("/api/results", requireStaff, (req, res) => {
  const user = currentUser(req);

  const results = db.attempts
    .filter(a => a.result && (
      user.role === "admin" ||
      db.exams.find(e => e.id === a.examId)?.creator === user.id
    ))
    .map(a => ({
      ...a.result,
      attemptId: a.id,
      examId: a.examId
    }));

  res.json(results);
});
// Download exam results as CSV
app.get("/api/results/export.csv", requireStaff, (req, res) => {
  const user = currentUser(req);

  const results = db.attempts
    .filter(a => a.result && (
      user.role === "admin" ||
      db.exams.find(e => e.id === a.examId)?.creator === user.id
    ))
    .map(a => a.result);

  const columns = [
    "Student",
    "Class",
    "Exam",
    "Score",
    "Total",
    "Percentage",
    "Date"
  ];

  const csvCell = value => {
    let text = String(value ?? "");

    // Prevent spreadsheet formula injection.
    if (/^[=+\-@]/.test(text)) {
      text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
  };

  const rows = results.map(result => [
    result.student,
    result.className || "Class not recorded",
    result.exam,
    result.score,
    result.total,
    result.percentage + "%",
    result.submittedAt
  ]);

  const csv = [
    columns.map(csvCell).join(","),
    ...rows.map(row => row.map(csvCell).join(","))
  ].join("\r\n");

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="cbt-results.csv"'
  );

  res.send("\uFEFF" + csv);
});
app.post("/api/retakes/:id/approve", requireAdmin, (req, res) => {
  const attempt = db.attempts.find(
    a => a.id === req.params.id && a.submitted
  );

  if (!attempt) return res.status(404).json({ error: "Submitted attempt not found." });

  attempt.retakeApproved = true;
  save();
  res.json({ ok: true });
});
// OFFLINE MODE: Administrator checks local synchronization status
app.get("/api/offline/sync-status", requireAdmin, (req, res) => {
  const pending = db.attempts.filter(
    attempt => attempt.submitted && !attempt.syncedAt
  );

  const synced = db.attempts.filter(
    attempt => attempt.submitted && attempt.syncedAt
  );

  res.json({
    mode: "offline-ready",
    pendingResults: pending.length,
    syncedResults: synced.length,
    totalSubmitted: pending.length + synced.length
  });
});// OFFLINE MODE: Export submitted results for backup
app.get("/api/offline/export-results", requireAdmin, (req, res) => {
  const results = db.attempts
    .filter(attempt => attempt.submitted && attempt.result)
    .map(attempt => ({
      attemptId: attempt.id,
      examId: attempt.examId,
      studentId: attempt.studentId,
      student: attempt.student,
      result: attempt.result,
      syncStatus: attempt.syncStatus || "pending",
      syncedAt: attempt.syncedAt || null
    }));

  const backup = {
    format: "cbt-hub-results-v1",
    exportedAt: new Date().toISOString(),
    results
  };

  res.setHeader(
    "Content-Disposition",
    'attachment; filename="cbt-hub-results-backup.json"'
  );
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(backup, null, 2));
});
// PHONE LOCAL NETWORK ADDRESS
app.get("/api/network", (req, res) => {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  for (const entries of Object.values(interfaces)) {
    for (const entry of entries || []) {
      if (entry && entry.family === "IPv4" && !entry.internal) {
        addresses.push({
          address: entry.address,
          url: `http://${entry.address}:${PORT}`
        });
      }
    }
  }

  res.setHeader("Cache-Control", "no-store");

  res.json({
    listening: "0.0.0.0",
       port: Number(PORT),
    localAddresses: addresses 
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function initializePersistentDatabase() {
  const configured = !!(
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SECRET_KEY
  );

  // Allow local offline operation without Supabase credentials.
  if (!configured) {
    if (process.env.RENDER) {
      throw new Error("Supabase credentials are required on Render.");
    }

    console.warn("Supabase not configured. Using local database.");
    return;
  }

  const rows = await supabaseRequest(
    "app_state?select=payload&id=eq.primary"
  );

  if (Array.isArray(rows) && rows.length === 1) {
    const saved = rows[0].payload;

    if (!saved || typeof saved !== "object" ||
        !Array.isArray(saved.users)) {
      throw new Error("Supabase database data is invalid.");
    }

    db = { ...blankDB(), ...saved };
    db.settings = {
      ...blankDB().settings,
      ...(saved.settings || {})
    };

    const temp = DB_FILE + ".tmp";
    fs.writeFileSync(temp, JSON.stringify(db, null, 2));
    fs.renameSync(temp, DB_FILE);

    console.log("Existing database loaded from Supabase.");
    return;
  }

  throw new Error(
    "Supabase database record was not found. Startup cancelled to protect your data."
  );
}

initializePersistentDatabase()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log("CBT HUB running on port " + PORT);
    });
  })
  .catch(error => {
    console.error("DATABASE STARTUP FAILED:", error.message);
    process.exit(1);
  });


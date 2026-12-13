
"use strict";

function config() {
  const url = String(process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = String(process.env.SUPABASE_SECRET_KEY || "");
  if (!url || !key) throw new Error("Supabase is not configured.");
  return { url, key };
}

async function supabaseRequest(resource, method = "GET", body, extraHeaders = {}) {
  const { url, key } = config();

  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    Accept: "application/json",
    Prefer: "return=representation",
    ...(extraHeaders || {})
  };

  const response = await fetch(`${url}/rest/v1/${resource}`, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(12000)
  });

  const raw = await response.text();
  let data = [];
  try { data = raw ? JSON.parse(raw) : []; } catch {}

  if (!response.ok) {
    console.error("Supabase request failed:", response.status, raw);
    throw new Error("Database request failed. Please contact the Main Administrator.");
  }

  return data;
}

async function checkSupabaseConnection() {
  try {
    await supabaseRequest("schools?select=id&limit=1");
    return { configured: true, connected: true };
  } catch {
    return {
      configured: !!(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY),
      connected: false,
      reason: "connection_check_failed"
    };
  }
}

module.exports = { checkSupabaseConnection, supabaseRequest };

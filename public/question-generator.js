/* MICAN CBT HUB - Free Offline Question Generator
   No paid AI service or internet connection required.
*/
(function () {
  "use strict";

  const CLASSES = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];

  const SUBJECTS = [
    "Mathematics", "English Language", "Biology", "Chemistry", "Physics",
    "Further Mathematics", "Agricultural Science", "Economics", "Government",
    "Civic Education", "Geography", "Literature in English", "CRS/IRS",
    "Computer Studies", "Basic Technology", "Basic Science", "Business Studies",
    "Financial Accounting", "Commerce", "History", "Home Economics", "French",
    "Physical and Health Education"
  ];

  // Each question contains:
  // [Question, Correct answer, Wrong answer 1, Wrong answer 2, Wrong answer 3]

  const BANK = {
    "Mathematics": [
      ["Calculate 18 + 27.", "45", "44", "46", "55"],
      ["Calculate 84 − 39.", "45", "43", "53", "55"],
      ["Calculate 12 × 8.", "96", "86", "108", "92"],
      ["Calculate 144 ÷ 12.", "12", "10", "14", "16"],
      ["Find 25% of 240.", "60", "50", "70", "80"],
      ["Solve 3x + 5 = 20.", "5", "4", "6", "7"],
      ["Find the area of a rectangle 12 cm long and 7 cm wide.", "84 cm²", "38 cm²", "19 cm²", "96 cm²"],
      ["Simplify the ratio 18:24.", "3:4", "2:3", "4:5", "6:8"],
      ["Find the mean of 4, 6, 8 and 10.", "7", "6", "8", "9"],
      ["A trader buys an item for ₦800 and sells it for ₦1,000. Find the profit.", "₦200", "₦100", "₦180", "₦250"]
    ],

    "English Language": [
      ["A word opposite in meaning to 'ancient' is _____.", "modern", "old", "historic", "past"],
      ["Which of these is a noun?", "education", "quickly", "beautiful", "run"],
      ["The plural of 'child' is _____.", "children", "childs", "childes", "childrens"],
      ["A group of words expressing a complete thought is a _____.", "sentence", "phrase", "syllable", "letter"],
      ["Choose the correctly punctuated sentence.", "Where are you going?", "Where are you going.", "Where are you going,", "where are you going?"]
    ],

    "Biology": [
      ["The basic structural and functional unit of life is the _____.", "cell", "tissue", "organ", "system"],
      ["The organelle mainly responsible for photosynthesis is the _____.", "chloroplast", "mitochondrion", "nucleus", "ribosome"],
      ["The movement of water through a selectively permeable membrane is _____.", "osmosis", "diffusion", "transpiration", "respiration"],
      ["Which blood cells help defend the body against infection?", "white blood cells", "red blood cells", "platelets", "plasma"],
      ["The process by which green plants make food is _____.", "photosynthesis", "fermentation", "digestion", "excretion"]
    ],

    "Chemistry": [
      ["The chemical symbol for sodium is _____.", "Na", "So", "S", "N"],
      ["A substance with pH below 7 is generally _____.", "acidic", "alkaline", "neutral", "metallic"],
      ["The smallest particle of an element that retains its properties is an _____.", "atom", "ion", "molecule", "compound"],
      ["The chemical formula for water is _____.", "H₂O", "CO₂", "O₂", "NaCl"],
      ["A mixture can usually be separated by _____.", "physical methods", "nuclear reactions", "changing elements", "creating atoms"]
    ],

    "Physics": [
      ["The SI unit of force is the _____.", "newton", "joule", "watt", "pascal"],
      ["Speed is calculated as _____.", "distance divided by time", "time divided by distance", "mass times volume", "force divided by area"],
      ["The instrument used to measure electric current is an _____.", "ammeter", "voltmeter", "thermometer", "barometer"],
      ["The SI unit of power is the _____.", "watt", "newton", "metre", "kelvin"],
      ["Energy cannot be created or destroyed. This is the law of conservation of _____.", "energy", "mass", "momentum only", "charge only"]
    ],

    "Further Mathematics": [
      ["The derivative of x² with respect to x is _____.", "2x", "x", "x²", "2"],
      ["If log₁₀ 100 = x, find x.", "2", "10", "100", "1"],
      ["The roots of x² − 5x + 6 = 0 are _____.", "2 and 3", "1 and 6", "−2 and −3", "0 and 6"],
      ["The gradient of y = 3x + 4 is _____.", "3", "4", "7", "1/3"],
      ["The sum of the interior angles of a triangle is _____.", "180°", "90°", "270°", "360°"]
    ],

    "Agricultural Science": [
      ["The removal of unwanted plants from a farm is called _____.", "weeding", "pruning", "harvesting", "irrigation"],
      ["The commercial rearing of fish is called _____.", "pisciculture", "apiculture", "silviculture", "horticulture"],
      ["Which soil type generally has the largest particles?", "sand", "clay", "silt", "loam"],
      ["Farm records help farmers to _____.", "monitor costs and output", "stop rainfall", "change soil minerals", "prevent all pests"],
      ["Growing crops and rearing animals together is _____.", "mixed farming", "monocropping", "ranching only", "fishing"]
    ],

    "Economics": [
      ["The basic economic problem arises because resources are _____.", "scarce", "unlimited", "always free", "identical"],
      ["The reward for labour is called _____.", "wages", "rent", "interest", "profit"],
      ["A market with one seller is called a _____.", "monopoly", "duopoly", "perfect competition", "monopsony"],
      ["The next best alternative forgone is the _____.", "opportunity cost", "total revenue", "market price", "profit"],
      ["The law of demand describes the usual relationship between price and quantity _____.", "demanded", "supplied", "produced", "stored"]
    ],

    "Government": [
      ["The arm of government responsible for making laws is the _____.", "legislature", "executive", "judiciary", "civil service"],
      ["Power shared between central and regional governments is _____.", "federalism", "unitary system", "monarchy", "dictatorship"],
      ["The rule of law means that _____.", "everyone is subject to the law", "leaders are above the law", "only citizens obey laws", "courts make every policy"],
      ["The judiciary mainly _____.", "interprets the law", "conducts elections", "makes the budget", "collects taxes"],
      ["A constitution is the _____.", "fundamental law of a state", "campaign speech", "court building", "party manifesto"]
    ],

    "Civic Education": [
      ["A responsibility of a citizen is to _____.", "obey lawful rules", "destroy public property", "ignore other people's rights", "avoid all community duties"],
      ["The right to express opinions peacefully is freedom of _____.", "expression", "movement only", "ownership", "employment"],
      ["Democracy is government by the _____.", "people", "army", "monarch alone", "judges alone"],
      ["A symbol of Nigerian national identity is the _____.", "national flag", "private company logo", "school timetable", "market receipt"],
      ["Tolerance means _____.", "respecting differences", "forcing everyone to agree", "rejecting other cultures", "avoiding all discussion"]
    ],

    "Geography": [
      ["The imaginary line dividing Earth into Northern and Southern Hemispheres is the _____.", "Equator", "Prime Meridian", "Tropic of Cancer", "Arctic Circle"],
      ["The instrument used to measure atmospheric pressure is a _____.", "barometer", "rain gauge", "thermometer", "anemometer"],
      ["The wearing away of land by water or wind is _____.", "erosion", "deposition", "condensation", "evaporation"],
      ["Lines joining places of equal height on a map are _____.", "contours", "isobars", "isotherms", "latitudes"],
      ["The main energy source driving the water cycle is the _____.", "Sun", "Moon", "Earth's core", "ocean floor"]
    ],

    "Literature in English": [
      ["A comparison using 'like' or 'as' is a _____.", "simile", "metaphor", "irony", "pun"],
      ["A play is mainly written to be _____.", "performed", "measured", "cultivated", "translated only"],
      ["The central idea explored in a literary work is its _____.", "theme", "setting", "rhyme", "publisher"],
      ["The person who tells a story is the _____.", "narrator", "audience", "publisher", "editor"],
      ["Giving human qualities to non-human things is _____.", "personification", "alliteration", "hyperbole", "euphemism"]
    ],

    "CRS/IRS": [
      ["A parable is a _____.", "short story used to teach a lesson", "list of dates", "type of building", "musical instrument"],
      ["The holy book of Islam is the _____.", "Qur'an", "Bible", "Vedas", "Tripitaka"],
      ["The holy book of Christianity is the _____.", "Bible", "Qur'an", "Vedas", "Tripitaka"],
      ["Honesty is an example of a _____.", "moral value", "weather condition", "economic system", "map feature"],
      ["Prayer is commonly understood as _____.", "communication with God", "taxation", "a scientific formula", "market exchange"]
    ],

    "Computer Studies": [
      ["The main processing component of a computer is the _____.", "CPU", "monitor", "keyboard", "printer"],
      ["Which of these is an input device?", "keyboard", "speaker", "monitor", "projector"],
      ["A step-by-step method for solving a problem is an _____.", "algorithm", "icon", "output", "folder"],
      ["Binary numbers use the digits _____.", "0 and 1", "1 and 2", "0 to 9", "A and B"],
      ["A program used to access websites is a _____.", "web browser", "spreadsheet", "speaker", "file cabinet"]
    ],

    "Basic Technology": [
      ["A tool used for tightening or loosening nuts is a _____.", "spanner", "file", "chisel", "hacksaw"],
      ["Joining metals by heating is commonly called _____.", "welding", "weaving", "moulding", "painting"],
      ["A grooved wheel used with a rope is a _____.", "pulley", "wedge", "screw", "lever"],
      ["A technical drawing is used to _____.", "communicate details of an object", "tell a fictional story", "forecast weather", "record songs"],
      ["A safety helmet is used mainly to _____.", "protect the head", "increase speed", "measure distance", "cut materials"]
    ],

    "Basic Science": [
      ["The change of liquid water into water vapour is _____.", "evaporation", "freezing", "melting", "condensation"],
      ["The planet known as the Red Planet is _____.", "Mars", "Venus", "Jupiter", "Mercury"],
      ["The gas humans need for aerobic respiration is _____.", "oxygen", "nitrogen", "carbon dioxide", "hydrogen"],
      ["A force can change an object's _____.", "motion or shape", "chemical symbol only", "age", "name"],
      ["The organ that pumps blood around the human body is the _____.", "heart", "lung", "kidney", "stomach"]
    ],

    "Business Studies": [
      ["A person who buys goods for personal use is a _____.", "consumer", "producer", "wholesaler", "broker"],
      ["A document showing goods sold and the amount due is an _____.", "invoice", "receipt", "cheque", "agenda"],
      ["The exchange of goods and services is _____.", "trade", "farming", "mining", "manufacturing"],
      ["A business owned by one person is a _____.", "sole proprietorship", "partnership", "cooperative", "public corporation"],
      ["Good customer service aims to _____.", "meet customers' needs", "hide product details", "delay every order", "avoid communication"]
    ],

    "Financial Accounting": [
      ["The accounting equation is _____.", "Assets = Capital + Liabilities", "Assets = Income − Expenses", "Capital = Sales + Purchases", "Liabilities = Assets + Drawings"],
      ["Money owed by a business to outsiders is a _____.", "liability", "asset", "revenue", "drawing"],
      ["A document issued as evidence of payment is a _____.", "receipt", "quotation", "order note", "agenda"],
      ["Depreciation is the _____.", "reduction in an asset's value over time", "increase in cash sales", "owner's contribution", "total profit"],
      ["The book in which transactions are first recorded is a book of _____.", "original entry", "final accounts", "balances only", "inventory"]
    ],

    "Commerce": [
      ["The movement of goods from producer to consumer is called _____.", "distribution", "extraction", "consumption only", "division"],
      ["A retailer sells mainly to the _____.", "final consumer", "manufacturer", "importer only", "central bank"],
      ["Buying goods from another country is _____.", "importation", "exportation", "barter", "production"],
      ["Insurance helps businesses to _____.", "share financial risks", "remove every danger", "guarantee profit", "stop competition"],
      ["A warehouse is mainly used for _____.", "storing goods", "printing money", "measuring rainfall", "making laws"]
    ],

    "History": [
      ["History is the study of _____.", "past human events", "future weather", "chemical reactions", "mathematical symbols"],
      ["An archaeologist studies the past partly through _____.", "material remains", "daily forecasts", "advertisements", "currency rates"],
      ["A diary written by an eyewitness is a _____.", "primary source", "secondary source", "fictional source", "modern review"],
      ["The trans-Saharan trade crossed the _____.", "Sahara Desert", "Atlantic Ocean", "Amazon Forest", "Himalayas"],
      ["A timeline shows events in _____.", "chronological order", "alphabetical order", "random order", "order of size"]
    ],

    "Home Economics": [
      ["A balanced diet contains _____.", "different nutrients in suitable proportions", "only carbohydrates", "only proteins", "only fats"],
      ["Before preparing food, you should first _____.", "wash your hands", "taste raw meat", "leave food uncovered", "reuse dirty utensils"],
      ["A needle is mainly used for _____.", "sewing", "cooking", "weighing", "ironing"],
      ["Food preservation helps to _____.", "slow spoilage", "increase contamination", "remove all nutrients", "raise food temperature always"],
      ["A family budget helps to _____.", "plan income and expenses", "increase income automatically", "avoid record keeping", "remove all needs"]
    ],

    "French": [
      ["The French word 'bonjour' means _____.", "hello / good morning", "good night", "thank you", "goodbye"],
      ["The French word 'merci' means _____.", "thank you", "please", "sorry", "welcome"],
      ["The French word for 'book' is _____.", "livre", "maison", "eau", "chat"],
      ["'Au revoir' is used when _____.", "saying goodbye", "saying thank you", "asking the time", "ordering food"],
      ["The French word 'rouge' means _____.", "red", "blue", "green", "white"]
    ],

    "Physical and Health Education": [
      ["Regular physical activity helps improve _____.", "fitness and wellbeing", "inactivity", "poor posture", "dehydration"],
      ["A warm-up prepares the body for _____.", "exercise", "sleep only", "eating", "reading"],
      ["The nutrient important for growth and tissue repair is _____.", "protein", "fibre", "salt", "water only"],
      ["Fair play in sports means _____.", "following rules and respecting others", "cheating to win", "ignoring officials", "disrespecting opponents"],
      ["Adequate water intake helps the body to _____.", "maintain hydration", "stop all illnesses", "replace sleep", "avoid all exercise"]
    ]
  };

  let generatedQuestions = [];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  function shuffle(items) {
    const copy = items.slice();

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function buildQuestion(subject, className, difficulty, row) {
    let question = row[0];
    let correct = row[1];
    let wrong = row.slice(2, 5);

    // Extra generated Mathematics questions for Medium difficulty.
    if (subject === "Mathematics" && difficulty === "Medium") {
      const a = 12 + Math.floor(Math.random() * 30);
      const b = 3 + Math.floor(Math.random() * 12);
      const answer = a + b;

      question = `A learner has ${a} books and receives ${b} more. How many books does the learner have now?`;
      correct = String(answer);
      wrong = [
        String(answer + 2),
        String(answer - 3),
        String(answer + 5)
      ];
    }

    // Extra generated Mathematics questions for Hard difficulty.
    if (subject === "Mathematics" && difficulty === "Hard") {
      const length = 4 + Math.floor(Math.random() * 8);
      const width = 3 + Math.floor(Math.random() * 7);
      const answer = length * width;

      question = `A rectangular classroom floor is ${length} m long and ${width} m wide. What is its area?`;
      correct = `${answer} m²`;

      wrong = [
        `${answer + 2} m²`,
        `${2 * (length + width)} m²`,
        `${answer - 2} m²`
      ];
    }

    const options = shuffle([correct].concat(wrong));

    return {
      text: question,
      options: options,
      answer: options.indexOf(correct),
      subject: subject,
      className: className,
      topic: `${difficulty} level`
    };
  }

  // Display the generator inside the question-management page.
  window.renderOfflineQuestionGenerator = function () {
    let html = `
      <details class="panel" open>
        <summary><b>MICAN Free Question Generator</b></summary>

        <p class="muted">
          Works offline. Choose a class, subject, difficulty and number
          of questions. Review every question before saving.
        </p>

        <div class="formgrid">

          <div>
            <label>Class</label>
            <select id="micanGeneratorClass">`;

    CLASSES.forEach(function (value) {
      html += `<option value="${value}">${value}</option>`;
    });

    html += `
            </select>
          </div>

          <div>
            <label>Subject</label>
            <select id="micanGeneratorSubject">
              <option value="Mixed">All subjects (mixed)</option>`;

    SUBJECTS.forEach(function (value) {
      html += `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`;
    });

    html += `
            </select>
          </div>

          <div>
            <label>Difficulty</label>
            <select id="micanGeneratorDifficulty">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div>
            <label>Number of questions (1–50)</label>
            <input
              id="micanGeneratorCount"
              type="number"
              min="1"
              max="50"
              value="10"
            >
          </div>

        </div>

        <button type="button" onclick="micanGenerateQuestions()">
          Generate questions
        </button>

        <div id="micanGeneratorPreview"></div>
      </details>
    `;

    return html;
  };

  // Generate the selected questions.
  window.micanGenerateQuestions = function () {
    const className =
      document.getElementById("micanGeneratorClass").value;

    const selectedSubject =
      document.getElementById("micanGeneratorSubject").value;

    const difficulty =
      document.getElementById("micanGeneratorDifficulty").value;

    const rawCount =
      Number(document.getElementById("micanGeneratorCount").value);

    const count = Math.max(
      1,
      Math.min(50, Number.isFinite(rawCount) ? rawCount : 10)
    );

    const subjects =
      selectedSubject === "Mixed"
        ? shuffle(SUBJECTS)
        : [selectedSubject];

    generatedQuestions = [];

    const used = {};

    for (let i = 0; i < count; i++) {
      const subject = subjects[i % subjects.length];
      const pool = BANK[subject] || BANK["Mathematics"];

      used[subject] = used[subject] || [];

      let available = pool
        .map(function (_, index) {
          return index;
        })
        .filter(function (index) {
          return !used[subject].includes(index);
        });

      if (available.length === 0) {
        used[subject] = [];

        available = pool.map(function (_, index) {
          return index;
        });
      }

      const chosenIndex =
        available[Math.floor(Math.random() * available.length)];

      used[subject].push(chosenIndex);

      generatedQuestions.push(
        buildQuestion(
          subject,
          className,
          difficulty,
          pool[chosenIndex]
        )
      );
    }

    // Display the generated questions for teacher review.
    let html = `<h3>Preview (${generatedQuestions.length} questions)</h3>`;

    generatedQuestions.forEach(function (item, index) {
      html += `
        <div class="item">
          <b>${index + 1}. ${escapeHTML(item.text)}</b>
      `;

      item.options.forEach(function (option, optionIndex) {
        html += `
          <p>
            ${"ABCD"[optionIndex]}. ${escapeHTML(option)}
            ${
              optionIndex === item.answer
                ? '<span class="pill">Correct answer</span>'
                : ""
            }
          </p>
        `;
      });

      html += `
          <p class="muted">
            ${escapeHTML(item.subject)}
            · ${escapeHTML(item.className)}
            · ${escapeHTML(item.topic)}
          </p>

          <button
            class="secondary"
            type="button"
            onclick="micanSaveOneQuestion(${index})"
          >
            Save this question
          </button>
        </div>
      `;
    });

    html += `
      <button type="button" onclick="micanSaveAllQuestions()">
        Save all ${generatedQuestions.length} questions
      </button>
    `;

    document.getElementById("micanGeneratorPreview").innerHTML = html;
  };

  // Save one question to the existing question bank.
  window.micanSaveOneQuestion = async function (index) {
    const question = generatedQuestions[index];

    if (!question) return;

    try {
      await api("/api/questions", {
        method: "POST",
        body: JSON.stringify(question)
      });

      alert("Question saved to the question bank.");

    } catch (error) {
      alert(
        "Could not save question: " +
        (error.message || error)
      );
    }
  };

  // Save all generated questions to the existing question bank.
  window.micanSaveAllQuestions = async function () {
    let saved = 0;

    for (const question of generatedQuestions) {
      try {
        await api("/api/questions", {
          method: "POST",
          body: JSON.stringify(question)
        });

        saved++;

      } catch (error) {
        alert(
          `${saved} of ${generatedQuestions.length} questions saved. ` +
          `The next save failed: ${error.message || error}`
        );

        return;
      }
    }

    alert(
      `${saved} of ${generatedQuestions.length} questions saved to the question bank.`
    );
  };
window.micanClearGeneratedQuestions = function () {
  generatedQuestions = [];
  const preview = document.getElementById("micanGeneratorPreview");
  if (preview) preview.innerHTML = "";
};

window.micanRefreshGenerator = function () {
  if (typeof window.renderOfflineQuestionGenerator === "function") {
    const slot = document.getElementById("offlineQuestionGenerator");
    if (slot) {
      slot.innerHTML = window.renderOfflineQuestionGenerator();
    }
  }
};
})();
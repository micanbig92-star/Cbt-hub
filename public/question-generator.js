
(function () {
  "use strict";

  const topics = [
    "Mixed",
    "Addition",
    "Subtraction",
    "Multiplication",
    "Division",
    "Percentage",
    "Area of Rectangle",
    "Perimeter",
    "Simple Equations"
  ];

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = randomInt(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function makeOptions(answer, step) {
    const choices = new Set([answer]);
    let attempts = 0;

    while (choices.size < 4 && attempts < 100) {
      attempts++;
      const offset = randomInt(1, 5) * step;
      const candidate = Math.random() < 0.5
        ? answer + offset
        : answer - offset;

      if (candidate >= 0 && candidate !== answer) {
        choices.add(candidate);
      }
    }

    let fallback = answer + step;
    while (choices.size < 4) {
      if (fallback !== answer) choices.add(fallback);
      fallback += step;
    }

    return shuffle(Array.from(choices));
  }

  function createQuestion(topic, difficulty) {
    const scale = {
      Easy: 10,
      Medium: 50,
      Hard: 100
    }[difficulty] || 10;

    let a, b, answer, text, step = 1;

    if (topic === "Mixed") {
      topic = topics[randomInt(1, topics.length - 1)];
    }

    switch (topic) {
      case "Addition":
        a = randomInt(1, scale);
        b = randomInt(1, scale);
        answer = a + b;
        text = `Calculate ${a} + ${b}.`;
        break;

      case "Subtraction":
        a = randomInt(1, scale);
        b = randomInt(1, a);
        answer = a - b;
        text = `Calculate ${a} - ${b}.`;
        break;

      case "Multiplication":
        a = randomInt(2, difficulty === "Easy" ? 12 : scale);
        b = randomInt(2, difficulty === "Easy" ? 12 : 20);
        answer = a * b;
        text = `Calculate ${a} × ${b}.`;
        break;

      case "Division":
        b = randomInt(2, difficulty === "Easy" ? 12 : 20);
        answer = randomInt(2, scale);
        a = b * answer;
        text = `Calculate ${a} ÷ ${b}.`;
        break;

      case "Percentage":
        b = [10, 20, 25, 50, 75][randomInt(0, 4)];
        a = randomInt(2, scale) * 4;
        answer = (a * b) / 100;
        text = `Find ${b}% of ${a}.`;
        break;

      case "Area of Rectangle":
        a = randomInt(2, scale);
        b = randomInt(2, scale);
        answer = a * b;
        text = `Find the area of a rectangle with length ${a} cm and width ${b} cm.`;
        break;

      case "Perimeter":
        a = randomInt(2, scale);
        b = randomInt(2, scale);
        answer = 2 * (a + b);
        text = `Find the perimeter of a rectangle with length ${a} cm and width ${b} cm.`;
        break;

      case "Simple Equations":
        a = randomInt(2, difficulty === "Easy" ? 20 : scale);
        b = randomInt(1, scale);
        answer = a;
        text = `If x + ${b} = ${a + b}, find the value of x.`;
        break;

      default:
        a = randomInt(1, scale);
        b = randomInt(1, scale);
        answer = a + b;
        text = `Calculate ${a} + ${b}.`;
    }

    const options = makeOptions(answer, step);
    const correctIndex = options.indexOf(answer);

    return {
      text,
      options: options.map(String),
      answer: correctIndex,
      subject: "Mathematics",
      className: document.getElementById("micanGeneratorClass")?.value || "JSS1",
      topic
    };
  }

  let generatedQuestions = [];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  window.renderOfflineQuestionGenerator = function () {
    return `
      <details class="panel">
        <summary><b>Free Offline Question Generator</b></summary>

        <p class="muted">
          Generate Mathematics multiple-choice questions without internet
          access or a paid AI service.
        </p>

        <div class="formgrid">
          <div>
            <label>Class</label>
            <select id="micanGeneratorClass">
              <option>JSS1</option>
              <option>JSS2</option>
              <option>JSS3</option>
              <option>SS1</option>
              <option>SS2</option>
              <option>SS3</option>
            </select>
          </div>

          <div>
            <label>Topic</label>
            <select id="micanGeneratorTopic">
              ${topics.map(t => `<option>${t}</option>`).join("")}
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
            <label>Number of questions</label>
            <input id="micanGeneratorCount" type="number"
              min="1" max="50" value="10">
          </div>
        </div>

        <button type="button" onclick="micanGenerateQuestions()">
          Generate Questions
        </button>

        <div id="micanGeneratorPreview"></div>
      </details>
    `;
  };

  window.micanGenerateQuestions = function () {
    const topic = document.getElementById("micanGeneratorTopic").value;
    const difficulty = document.getElementById("micanGeneratorDifficulty").value;
    const countInput = document.getElementById("micanGeneratorCount");
    const count = Math.max(1, Math.min(50, Number(countInput.value) || 10));

    countInput.value = count;

    generatedQuestions = Array.from({ length: count }, () =>
      createQuestion(topic, difficulty)
    );

    const preview = document.getElementById("micanGeneratorPreview");

    preview.innerHTML = `
      <h3>Generated Questions (${generatedQuestions.length})</h3>
      ${generatedQuestions.map((q, index) => `
        <div class="item">
          <b>${index + 1}. ${escapeHTML(q.text)}</b>
          ${q.options.map((option, i) => `
            <p>${"ABCD"[i]}. ${escapeHTML(option)}
              ${i === q.answer ? '<span class="pill">Correct answer</span>' : ""}
            </p>
          `).join("")}
          <p class="muted">${escapeHTML(q.subject)} · ${escapeHTML(q.className)} · ${escapeHTML(q.topic)}</p>
          <button type="button" class="secondary"
            onclick="micanSaveOneQuestion(${index})">
            Save this question
          </button>
        </div>
      `).join("")}

      <button type="button" onclick="micanSaveAllQuestions()">
        Save All Questions
      </button>
    `;
  };

  window.micanSaveOneQuestion = async function (index) {
    const question = generatedQuestions[index];
    if (!question) return;

    try {
      await api("/api/questions", {
        method: "POST",
        body: JSON.stringify(question)
      });
      alert("Question saved successfully.");
    } catch (error) {
      alert("Could not save question. Please check your permissions and try again.");
    }
  };

  window.micanSaveAllQuestions = async function () {
    if (!generatedQuestions.length) {
      alert("Generate questions first.");
      return;
    }

    let saved = 0;

    for (const question of generatedQuestions) {
      try {
        await api("/api/questions", {
          method: "POST",
          body: JSON.stringify(question)
        });
        saved++;
      } catch (error) {
        break;
      }
    }

    alert(saved + " of " + generatedQuestions.length + " questions saved.");
  };
})();

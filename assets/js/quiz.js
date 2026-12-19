// "Who are you?" selector + 3-question quiz. Renders inline, stores answers
// in sessionStorage so form.js can prefill the enquiry form as hidden fields.
// Plain script (not a module) so the site works when opened via file://.

const WHO_LABELS = {
  student: "Final-year student",
  "working-professional": "Working professional",
  "non-tech": "Career switcher"
};

// "What do you want next?" options depend on who-chip picked first, so a
// final-year student is never asked about "growing in my current role" and
// a working professional is never asked about landing a "first job".
const GOAL_OPTIONS_BY_WHO = {
  student: [
    { value: "first-job", label: "Land my first job in AI, data or security" },
    { value: "build-skills", label: "Build practical skills before I graduate" },
    { value: "explore", label: "Explore which field fits me best" }
  ],
  "working-professional": [
    { value: "switch", label: "Switch into a tech career" },
    { value: "grow", label: "Grow in my current role" },
    { value: "upskill", label: "Add an in-demand skill to my resume" }
  ],
  "non-tech": [
    { value: "switch", label: "Switch into a tech career" },
    { value: "new-skillset", label: "Build a completely new skill set" },
    { value: "explore-fit", label: "Explore if tech is the right move for me" }
  ]
};

const QUESTIONS = [
  {
    key: "goal",
    q: "What do you want next?"
  },
  {
    key: "interest",
    q: "Which area excites you most?",
    options: [
      { value: "agentic-generative-ai", label: "Agentic AI & Generative AI" },
      { value: "data-science-ai", label: "Data Science & AI" },
      { value: "cybersecurity-ethical-hacking", label: "Cyber Security & Ethical Hacking" }
    ]
  }
];

// Local blurb map kept in sync with data/programs.json — avoids a fetch
// dependency so the quiz also works over file://.
const PROGRAM_INFO = {
  "agentic-generative-ai": {
    name: "Agentic AI and Generative AI",
    blurb: "A 4-month weekend program in applied agentic AI and generative AI."
  },
  "data-science-ai": {
    name: "Data Science and Artificial Intelligence",
    blurb: "A 4-month weekend program covering data science and applied AI."
  },
  "cybersecurity-ethical-hacking": {
    name: "Cyber Security and Ethical Hacking",
    blurb: "A 4-month weekend program in applied cybersecurity and ethical hacking."
  }
};

const REASON_BY_GOAL = {
  "first-job": "A practical, weekend-friendly starting point — no need to pause your studies to build real skills.",
  "build-skills": "Hands-on weekend training that builds real, job-ready skills alongside your degree.",
  explore: "A structured way to explore the field hands-on before committing to a career direction.",
  switch: "A structured, dual-certified path to switch careers, with guaranteed OJT to back it up.",
  grow: "Hands-on weekend training and guaranteed OJT that builds directly on what you already know.",
  upskill: "A focused, weekend-only way to add an in-demand skill without stepping away from your job.",
  "new-skillset": "A structured, dual-certified path to build a brand-new skill set from the ground up.",
  "explore-fit": "Hands-on projects and real mentorship to help you test the waters before fully committing."
};

function recommend(answers) {
  return PROGRAM_INFO[answers.interest] ? answers.interest : "data-science-ai";
}

function trackEvent(name, payload) {
  window.biaTrackEvent?.(name, payload);
}

function initQuiz() {
  const chipsWrap = document.getElementById("whoChips");
  const quizWrap = document.getElementById("quizWrap");
  const stepContainer = document.getElementById("quizStepContainer");
  const progressBar = document.getElementById("quizProgressBar");
  if (!chipsWrap || !quizWrap || !stepContainer) return;

  const answers = {};
  let stepIndex = 0; // 0,1,2 map to QUESTIONS; 3 = result

  function setProgress() {
    const pct = Math.min(100, Math.round((stepIndex / QUESTIONS.length) * 100));
    progressBar.style.width = `${pct}%`;
  }

  function renderQuestion() {
    setProgress();
    const question = QUESTIONS[stepIndex];
    const options = question.key === "goal"
      ? (GOAL_OPTIONS_BY_WHO[answers.whoAreYou] || GOAL_OPTIONS_BY_WHO.student)
      : question.options;
    stepContainer.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.className = "quiz-question";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", question.q);

    const h = document.createElement("h3");
    h.textContent = question.q;
    wrap.appendChild(h);

    const optWrap = document.createElement("div");
    optWrap.className = "quiz-options";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        answers[question.key] = opt.value;
        stepIndex += 1;
        if (stepIndex < QUESTIONS.length) {
          renderQuestion();
        } else {
          renderResult();
        }
      });
      optWrap.appendChild(btn);
    });
    wrap.appendChild(optWrap);
    stepContainer.appendChild(wrap);

    const nav = document.createElement("div");
    nav.className = "quiz-nav";
    const back = document.createElement("button");
    back.type = "button";
    back.className = "btn btn-outline";
    back.textContent = "Back";
    back.addEventListener("click", () => {
      if (stepIndex === 0) {
        quizWrap.hidden = true;
        chipsWrap.querySelectorAll(".who-chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      } else {
        stepIndex -= 1;
        renderQuestion();
      }
    });
    nav.appendChild(back);
    stepContainer.appendChild(nav);

    stepContainer.querySelector(".quiz-option")?.focus();
  }

  function renderResult() {
    progressBar.style.width = "100%";
    const programId = recommend(answers);
    const info = PROGRAM_INFO[programId];
    const reason = REASON_BY_GOAL[answers.goal] || "";

    sessionStorage.setItem("biaQuizAnswers", JSON.stringify({ whoAreYou: answers.whoAreYou, ...answers }));
    trackEvent("quiz_complete", { programme: programId });

    stepContainer.innerHTML = "";
    const result = document.createElement("div");
    result.className = "quiz-result";
    result.innerHTML = `
      <p class="eyebrow">Recommended for you</p>
      <h3>${info.name}</h3>
      <p class="result-reason">${info.blurb} ${reason} This is guidance, not a guarantee — our team will confirm the right fit with you, no pressure either way.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#enquiry-form" data-quiz-cta>Get a free counselling call</a>
        <a class="btn btn-outline" href="programs.html#${programId}">See full program details</a>
      </div>
    `;
    stepContainer.appendChild(result);

    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "quiz-fallback-link";
    restart.style.marginTop = "16px";
    restart.style.background = "none";
    restart.style.border = "none";
    restart.style.cursor = "pointer";
    restart.textContent = "Retake the quiz";
    restart.addEventListener("click", () => {
      stepIndex = 0;
      renderQuestion();
    });
    stepContainer.appendChild(restart);
  }

  chipsWrap.querySelectorAll(".who-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chipsWrap.querySelectorAll(".who-chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      answers.whoAreYou = chip.dataset.who;
      trackEvent("quiz_start", { whoAreYou: answers.whoAreYou });
      quizWrap.hidden = false;
      stepIndex = 0;
      renderQuestion();
      quizWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

document.addEventListener("DOMContentLoaded", initQuiz);

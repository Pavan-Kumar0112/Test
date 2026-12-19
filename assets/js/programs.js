// Loads program data (fetch, with an inline fallback for file:// where
// fetch of local JSON is blocked) and renders program cards / blocks.
// Plain script (not a module) so the site works when opened via file://.

// Keep in sync with data/programs.json — used only when fetch fails.
const FALLBACK_PROGRAMS = [
  { "id": "data-science-ai", "name": "Data Science and Artificial Intelligence", "summary": "Turn raw data into decisions — a 4-month weekend program with dual certification and guaranteed OJT.", "duration": "4 months (weekend)", "audience": ["final-year", "working-professional", "career-switcher"], "audienceLabel": "Final-year students, working professionals & career switchers", "whoFor": "For anyone building a career in data — from statistics and analysis to applied data science and AI, taught on weekends only.", "whatYouLearn": ["Statistics and data analysis (TO CONFIRM — exact curriculum pending)", "Python and data tooling (TO CONFIRM)", "Machine learning and applied AI (TO CONFIRM)", "Data visualisation and real-world projects (TO CONFIRM)"], "roles": ["Data Scientist", "Machine Learning Engineer", "Deep Learning Engineer", "Data Mining Specialist", "AI Research Scientist", "Data Analyst", "Data Visualization Specialist", "AI Product Manager", "Big Data Engineer", "AI Consultant", "Quantitative Analyst", "AIOps Specialist", "Computer Vision Engineer", "Business Intelligence Analyst", "Conversational AI Developer", "Algorithm Developer", "AI/ML Model Validator", "AI Chatbot Designer", "NLP Engineer", "AI Solutions Architect"], "certificate": "International dual certification.", "image": "assets/img/programme-data-science.jpg" },
  { "id": "cybersecurity-ethical-hacking", "name": "Cyber Security and Ethical Hacking", "summary": "Learn to defend real systems — a 4-month weekend program with dual certification and guaranteed OJT.", "duration": "4 months (weekend)", "audience": ["final-year", "working-professional", "career-switcher"], "audienceLabel": "Final-year students, working professionals & career switchers", "whoFor": "For anyone who wants to defend modern systems and networks for a living — practical, hands-on cybersecurity and ethical hacking training on weekends only.", "whatYouLearn": ["Network and system security fundamentals (TO CONFIRM — exact curriculum pending)", "Ethical hacking and penetration testing (TO CONFIRM)", "Threat detection and incident response (TO CONFIRM)", "Security tools, labs and applied exercises (TO CONFIRM)"], "roles": ["Cyber Security Expert", "Cyber Security Engineer", "Application Security Engineer", "Penetration Tester", "Ethical Hacker", "Cyber Security Analyst", "Network Security Manager", "Cyber Security Consultant", "Web Application Security Tester", "Network Security Analyst", "Incident Responder", "Security Researcher", "Mobile Application Security Tester", "Information Security Analyst", "Security Administrator", "Cloud Security Specialist", "Vulnerability Assessor", "Network Security Engineer", "SOC (Security Operations Center) Analyst", "Security Compliance Analyst"], "certificate": "International dual certification.", "image": "assets/img/programme-cybersecurity.jpg" },
  { "id": "agentic-generative-ai", "name": "Agentic AI and Generative AI", "summary": "Go from fundamentals to applied AI in 4 weekend months — dual certification and guaranteed OJT included.", "duration": "4 months (weekend)", "audience": ["final-year", "working-professional", "career-switcher"], "audienceLabel": "Final-year students, working professionals & career switchers", "whoFor": "For anyone who wants real, hands-on skills in agentic and generative AI without pausing their studies or their job — classes run on weekends only.", "whatYouLearn": ["Generative AI & agentic AI development fundamentals (TO CONFIRM — exact curriculum pending)", "LLMs, RAG and multi-agent systems (TO CONFIRM)", "AI deployment and real-world use cases (TO CONFIRM)", "Applied AI projects (TO CONFIRM)"], "roles": ["AI Agent Developer", "Generative AI Engineer", "AI Innovation Specialist", "Multi‑Agent Systems Engineer", "Conversational AI Developer", "RAG (Retrieval Augmented Generation) Engineer", "AI Solutions Architect", "Autonomous Workflow Engineer", "LangChain Developer", "Agentic AI Architect", "Cognitive Systems Engineer", "Real‑Time AI Interaction Engineer", "Speech & Voice AI Developer", "AI Deployment Engineer", "AI Product Engineer", "Ethical AI & Governance Specialist", "AI Research Analyst", "Virtual Assistant Developer", "Enterprise AI Consultant", "Autonomous Systems Engineer"], "certificate": "International dual certification.", "image": "assets/img/programme-generative-ai.jpg" }
];

// Secondary catalog — no detailed role list supplied, listed by name only.
const OTHER_PROGRAMS = [
  "Cloud Computing and DevOps",
  "Java and JavaScript Full Stack Development",
  "Big Data, AWS and Hadoop",
  "Full Stack Web Development"
];

async function loadPrograms() {
  try {
    const res = await fetch("data/programs.json");
    if (!res.ok) throw new Error("bad response");
    return await res.json();
  } catch {
    return FALLBACK_PROGRAMS;
  }
}

function programCardHTML(p) {
  return `
    <article class="card programme-card" id="${p.id}">
      <div class="programme-media"><img src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="225"></div>
      <div class="meta-row">
        <span class="chip">${p.duration}</span>
        <a class="chip" href="programs.html#${p.id}">${p.roles.length}+ career roles</a>
      </div>
      <h3>${p.name}</h3>
      <p>${p.summary}</p>
      <span class="sticker-badge" style="margin-bottom:var(--space-2);">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5L16 9"/></svg>
        Guaranteed OJT*
      </span>
      <a class="btn btn-outline btn-block" href="programs.html#${p.id}">Learn more</a>
    </article>
  `;
}

function programBlockHTML(p) {
  return `
    <article class="programme-block" id="${p.id}" data-audience="${p.audience.join(" ")}">
      <div class="programme-block-head">
        <div>
          <h3>${p.name}</h3>
          <div class="meta-row">
            <span class="chip">Duration: ${p.duration}</span>
            <span class="chip">${p.audienceLabel}</span>
            <span class="chip chip-accent">Fresher salary from ₹5 LPA*</span>
            <span class="sticker-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5L16 9"/></svg>
              Guaranteed OJT*
            </span>
          </div>
        </div>
        <a class="btn btn-primary" href="contact.html?programme=${p.id}#enquiry-form">Enquire</a>
      </div>
      <p>${p.whoFor}</p>
      <div class="programme-block-body">
        <div>
          <h4>What you'll learn</h4>
          <ul class="learn-list">
            ${p.whatYouLearn.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4>What you walk away with</h4>
          <p>${p.certificate}</p>
        </div>
      </div>
      <div class="roles-wrap">
        <h4>Roles you qualify for</h4>
        <div class="filter-row">
          ${p.roles.map((role) => `<span class="chip">${role}</span>`).join("")}
        </div>
      </div>
      <p class="programme-block-footnote">*Indicative fresher salary for this field — actual offers vary by employer, role and candidate performance.</p>
    </article>
  `;
}

function otherProgramsHTML() {
  return OTHER_PROGRAMS.map((name) => `<span class="chip">${name}</span>`).join("");
}

window.BIA_Programs = { loadPrograms, programCardHTML, programBlockHTML, otherProgramsHTML, OTHER_PROGRAMS };

// Enquiry form: validation, prefill from URL/quiz, and lead submission.
// Plain script (not a module) so the site works when opened via file://. Depends on config.js.
const CRM_WEBHOOK = window.BIA_CONFIG.CRM_WEBHOOK;
const BOOKING_URL = window.BIA_CONFIG.SITE.bookingUrl;

const MOBILE_PATTERN = /^[6-9]\d{9}$/;

/**
 * Single swappable submit function. Point CRM_WEBHOOK in config.js at the
 * real GoHighLevel webhook and this keeps working unchanged. With no
 * endpoint set, it logs to the console and throws, so the caller shows the
 * booking-link fallback instead of a false "success".
 */
async function submitLead(payload) {
  if (!CRM_WEBHOOK) {
    console.log("[submitLead] CRM_WEBHOOK not set — payload:", payload);
    throw new Error("CRM_WEBHOOK_NOT_SET");
  }
  const res = await fetch(CRM_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`CRM responded with ${res.status}`);
  return { ok: true };
}
window.BIA_submitLead = submitLead;

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || ""
  };
}

function getQuizAnswers() {
  try {
    const raw = sessionStorage.getItem("biaQuizAnswers");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function prefillProgramme(form) {
  const params = new URLSearchParams(window.location.search);
  const programme = params.get("programme");
  const select = form.querySelector('[name="programme"]');
  if (programme && select) {
    const option = Array.from(select.options).find((o) => o.value === programme);
    if (option) select.value = programme;
  }
}

function prefillFromQuiz(form) {
  const answers = getQuizAnswers();
  if (!answers) return;
  if (answers.name) form.querySelector('[name="name"]')?.setAttribute("value", answers.name);
  if (answers.mobile) form.querySelector('[name="mobile"]')?.setAttribute("value", answers.mobile);
  const occupationField = form.querySelector('[name="occupation"]');
  if (occupationField && answers.whoAreYou) {
    const map = {
      student: "Final-year student",
      "working-professional": "Working professional",
      "non-tech": "Career switcher"
    };
    const option = Array.from(occupationField.options).find((o) => o.value === map[answers.whoAreYou]);
    if (option) occupationField.value = option.value;
  }
  const programmeField = form.querySelector('[name="programme"]');
  if (programmeField && answers.interest) {
    const option = Array.from(programmeField.options).find((o) => o.value === answers.interest);
    if (option) programmeField.value = answers.interest;
  }
}

function setFieldError(row, message) {
  row.classList.add("has-error");
  const msg = row.querySelector(".error-msg");
  if (msg) msg.textContent = message;
}
function clearFieldError(row) {
  row.classList.remove("has-error");
}

function validateForm(form) {
  let valid = true;
  const nameRow = form.querySelector('[data-row="name"]');
  const name = form.querySelector('[name="name"]');
  if (!name.value.trim()) { setFieldError(nameRow, "Please enter your full name."); valid = false; }
  else clearFieldError(nameRow);

  const mobileRow = form.querySelector('[data-row="mobile"]');
  const mobile = form.querySelector('[name="mobile"]');
  if (!MOBILE_PATTERN.test(mobile.value.trim())) {
    setFieldError(mobileRow, "Enter a valid 10-digit mobile number.");
    valid = false;
  } else clearFieldError(mobileRow);

  const emailRow = form.querySelector('[data-row="email"]');
  const email = form.querySelector('[name="email"]');
  if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    setFieldError(emailRow, "Enter a valid email address.");
    valid = false;
  } else if (emailRow) clearFieldError(emailRow);

  const occupationRow = form.querySelector('[data-row="occupation"]');
  const occupation = form.querySelector('[name="occupation"]');
  if (occupation && !occupation.value) { setFieldError(occupationRow, "Please select one."); valid = false; }
  else if (occupationRow) clearFieldError(occupationRow);

  const consentRow = form.querySelector('[data-row="consent"]');
  const consent = form.querySelector('[name="consent"]');
  if (consent && !consent.checked) { setFieldError(consentRow, "Please accept to continue."); valid = false; }
  else if (consentRow) clearFieldError(consentRow);

  return valid;
}

function showStatus(form, type, html) {
  const status = form.querySelector(".form-status");
  if (!status) return;
  status.innerHTML = html;
  status.className = `form-status show ${type}`;
}

function initForm(form) {
  prefillProgramme(form);
  prefillFromQuiz(form);

  // Hidden tracking fields
  const utm = getUtmParams();
  Object.entries(utm).forEach(([key, value]) => {
    const field = form.querySelector(`[name="${key}"]`);
    if (field) field.value = value;
  });
  const pageUrlField = form.querySelector('[name="page_url"]');
  if (pageUrlField) pageUrlField.value = window.location.href;

  const answers = getQuizAnswers();
  const quizField = form.querySelector('[name="quiz_answers"]');
  if (quizField) quizField.value = answers ? JSON.stringify(answers) : "";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot
    const honeypot = form.querySelector('[name="website"]');
    if (honeypot && honeypot.value) return;

    if (!validateForm(form)) return;

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.dataset.originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending…";

    const timestampField = form.querySelector('[name="timestamp"]');
    if (timestampField) timestampField.value = new Date().toISOString();

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      await submitLead(payload);
      window.biaTrackEvent?.("lead_submit", { programme: payload.programme || "" });
      window.location.href = "thank-you.html";
    } catch (err) {
      console.error("Lead submission failed:", err);
      showStatus(
        form,
        "error",
        `Something went wrong sending your details. Please try again, or <a href="${BOOKING_URL}" target="_blank" rel="noopener">book your slot directly</a> instead.`
      );
      submitBtn.disabled = false;
      submitBtn.textContent = submitBtn.dataset.originalText;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lead-form").forEach(initForm);
});

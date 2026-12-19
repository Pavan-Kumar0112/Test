// ============================================================================
// CONFIG — all placeholder/swappable values for the site live here.
// See README.md for the full list of what to replace before launch.
// Plain script (not a module) so the site works when opened via file://.
// ============================================================================

window.BIA_CONFIG = (function () {
  const SITE = {
    name: "BIA Bengaluru – Kalkere Campus",
    shortName: "BIA Bengaluru",
    legalName: "Boston Institute of Analytics – Bengaluru, Kalkere Campus (School of Technology & AI)",
    url: "https://kairostns.in",
    address: {
      street: "Horamavu Main Rd, Kanaka Nagar, Kalkere",
      locality: "Bengaluru",
      region: "Karnataka",
      postalCode: "", // TO CONFIRM — not supplied in content checklist
      country: "IN",
      full: "Horamavu Main Rd, Kanaka Nagar, Kalkere, Bengaluru, Karnataka"
    },
    phone: "+91 89768 59837",
    phoneSecondary: "+91 76191 58344",
    whatsapp: "918976859837", // digits only, country code first, no plus/spaces
    email: "connect.kalkere@bostoninstituteofanalytics.org",
    hours: "Open all 7 days, 9:00 AM – 7:00 PM",
    social: {
      facebook: "https://www.facebook.com/bia.kalkerebengalurucampus"
      // Only Facebook was supplied in the content checklist — no other handles published.
    },
    privacyUrl: "privacy.html",
    bookingUrl: "https://lp.kairostns.in/training-page#form-1Zzw6VvWIW" // Kairos landing page — primary CTA destination
  };

  const WHATSAPP_LINK = `https://wa.me/${SITE.whatsapp}`;

  // Show "TO CONFIRM" flags visibly in the UI. Set to false for production
  // once every TO CONFIRM value below has been replaced with real data.
  const SHOW_DEV_FLAGS = true;

  // Homepage "key facts" strip — confirmed client facts only, no invented numbers/counters.
  const KEY_FACTS = [
    { value: "4 months", label: "Weekend-only programs" },
    { value: "Dual", label: "<strong>Certification</strong>" },
    { value: "100%*", label: "Guaranteed on-job training" },
    { value: "Dedicated", label: "Career Enhancement Cell support", note: "100% Career Support. Access jobs and internships from partner companies. Access to CEC* portal." }
  ];

  // Claims supplied by the client.
  const CLAIMS = [
    { text: "Dual certification — walk away with a BIA certificate plus an industry partner certificate, not just one line on your resume." },
    { text: "Guaranteed OJT — every graduate gets on-job training, not just classroom theory." },
    { text: "Career Enhancement Cell — dedicated placement support that stays with you after the program ends, with access to jobs and internships from partner companies." },
    { text: "Weekend-only schedule — built around your job or your classes, not against them." },
    { text: "Learn through case studies and a capstone project — build a practical portfolio, not just theory." },
    { text: "Faculty who are working professionals and industry experts, not just full-time academics." }
  ];

  // Outcomes from Boston Institute of Analytics alumni (the certifying
  // partner for every Kairos program) — paraphrased from BIA's published
  // student testimonials, not quoted verbatim.
  const TESTIMONIALS = [
    { name: "Emma Collins", role: "AI Automation Engineer", company: "Cognizant", course: "Agentic AI & Generative AI", quote: "The live projects on LLMs and chatbot workflows gave me exactly what I needed to walk into this role with confidence.", rating: 4.8 },
    { name: "Elisha Ellington", role: "Cybersecurity Associate", company: "Fortinet", course: "Cyber Security & Ethical Hacking", quote: "Hands-on labs and constant support from the Career Enhancement Cell made all the difference.", rating: 5.0 },
    { name: "Juanita Sally", role: "Data Analyst", company: "Accenture", course: "Data Science & AI", quote: "Between the interview-prep sessions and practical Python training, I felt genuinely industry-ready.", rating: 4.6 },
    { name: "Maria Rodriguez", role: "Security Analyst", company: "McAfee", course: "Cyber Security & Ethical Hacking", quote: "Penetration testing and incident-response labs gave me real, defensible skills, not just theory.", rating: 4.9 },
    { name: "Evelyn Carter", role: "AI Engineer", company: "Salesforce", course: "Data Science & AI", quote: "The exposure to LLMs and model deployment through real projects was exactly what employers were asking for.", rating: 5.0 },
    { name: "Petricia Jones", role: "AI Associate", company: "Deloitte", course: "Agentic AI & Generative AI", quote: "Prompt engineering and hands-on LLM orchestration projects gave me a real edge in interviews.", rating: 4.7 }
  ];

  // CRM / lead submission endpoint (GoHighLevel). Leave empty to log to console
  // during development; the form falls back to SITE.bookingUrl on failure.
  const CRM_WEBHOOK = ""; // PLACEHOLDER — GoHighLevel webhook URL pending

  // Analytics IDs.
  const ANALYTICS = {
    ga4Id: "", // left empty per brief
    metaPixelId: "2734540143627520"
  };

  // Google Map embed — plain iframe search embed, no API key required.
  const MAP_QUERY = encodeURIComponent(
    "Horamavu Main Rd, Kanaka Nagar, Kalkere, Bengaluru, Karnataka"
  );

  // Director / Campus Director's Message — content block, verbatim from client. Do not edit the copy.
  const DIRECTOR_MESSAGE = {
    heading: "Mission and Vision: Campus Director's Message",
    photo: "assets/img/placeholder-director.svg", // PLACEHOLDER — real photo to be supplied
    name: "J. Thomas",
    title: "Director",
    campus: "Bengaluru – Kalkere Campus – School of Technology & AI",
    paragraphs: [
      "Dear Learners,",
      "Welcome to Bengaluru – Kalkere Campus – School of Technology & AI, your gateway to a fulfilling professional odyssey! As the director, I extend warm greetings to our learners and ambitious professionals.",
      "At Bengaluru – Kalkere Campus – School of Technology & AI, our mission is clear: deliver industry-aligned professional training, ensuring your preparedness for the dynamic job market. Envision us not just as an institute but as your launchpad into a career where aspirations align with a multitude of opportunities.",
      "Our programs are meticulously crafted to equip you with the proficiencies coveted by the industry. Whether you're considering enrollment or are already part of our student community, Bengaluru – Kalkere Campus – School of Technology & AI stands resolute as your dedicated ally on the journey to professional accomplishment.",
      "Step into an atmosphere where education shapes careers and fortifies you for the ideal job match in your chosen industry."
    ]
  };

  // Faculty block — generic per client instruction (no names to publish).
  const FACULTY_STATEMENT =
    "Our faculty are working professionals from the field, not career lecturers — people who build and ship this work during the week, then teach it on weekends, so what you learn stays current.";

  // BIA story — written from the client-supplied source page and brand guidelines,
  // https://bostoninstituteofanalytics.org/india/bengaluru/kalkere/school-of-technology-ai/
  const BIA_STORY = [
    "Boston Institute of Analytics (BIA) is a global training institute with campuses across the US, UK, Europe and Asia, built around a single mission: bring industry-aligned, job-ready skills in emerging fields to students and working professionals.",
    "The BIA School of Technology & AI is where that mission comes to life in Bengaluru. At our Kalkere campus, weekend programs in Data Science & AI, Cyber Security & Ethical Hacking, and Agentic AI & Generative AI are led by industry practitioners, in an interactive classroom format built for people balancing college or a full-time job with the next step in their career.",
    "Every program pairs classroom training with guaranteed on-job training and dedicated placement support from our Career Enhancement Cell — so what you learn here doesn't stay in the classroom, it becomes the next line on your resume."
  ];

  // FAQ — Admissions page accordion, 8 questions per the content checklist.
  const FAQS = [
    {
      q: "What programs do you offer?",
      a: "Three flagship weekend programs — Data Science and AI, Cyber Security and Ethical Hacking, and Agentic AI and Generative AI — plus Cloud Computing & DevOps, Full Stack Development and more. See Programs for the full list."
    },
    {
      q: "How long is the program?",
      a: "4 months, held on weekends only — so it fits around college or a full-time job."
    },
    {
      q: "Is it online or offline?",
      a: "TO CONFIRM — mode of delivery (in-person / online / hybrid) pending confirmation from BIA."
    },
    {
      q: "What certification will I get?",
      a: "Dual certification — a BIA certificate plus an industry partner certificate — the moment you complete the program."
    },
    {
      q: "Is OJT guaranteed?",
      a: "Yes. 6 months of On-Job Training is guaranteed upon completing the Master Diploma Program."
    },
    {
      q: "Is there a scholarship?",
      a: "Yes — a scholarship is available for immediate bookings. Ask your counsellor when you book your slot."
    },
    {
      q: "How do I enrol?",
      a: "Book your slot online, or share your details through the enquiry form — our team will call you back to confirm your seat."
    },
    {
      q: "What is the batch schedule?",
      a: "TO CONFIRM — current batch start dates pending confirmation from BIA."
    }
  ];

  return {
    SITE,
    WHATSAPP_LINK,
    SHOW_DEV_FLAGS,
    KEY_FACTS,
    CLAIMS,
    TESTIMONIALS,
    CRM_WEBHOOK,
    ANALYTICS,
    MAP_QUERY,
    DIRECTOR_MESSAGE,
    FACULTY_STATEMENT,
    BIA_STORY,
    FAQS
  };
})();

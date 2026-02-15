document.getElementById("yr").textContent = new Date().getFullYear();

const translations = {
  en: {
    nav_features: "Features",
    nav_demo: "Demo",
    nav_contact: "Contact",
    nav_get_started: "Get Started",

    hero_title: "LandX — Real Estate Automation AI",
    hero_desc: "Capture leads, auto-reply, qualify buyers, schedule visits and follow-ups — 24/7.",
    try_demo: "Try Demo",
    see_features: "See Features",

    features_title: "What LandX Automates",
    f1_title: "Lead Capture",
    f1_desc: "Collect name, phone, budget, and location automatically.",
    f2_title: "Instant Replies",
    f2_desc: "Answers questions and sends property details quickly.",
    f3_title: "Lead Qualification",
    f3_desc: "Understands requirements and filters serious customers.",
    f4_title: "Follow-ups",
    f4_desc: "Reminds customers and increases conversions.",
    f5_title: "Visit Scheduling",
    f5_desc: "Suggests time slots and confirms bookings.",
    f6_title: "Reports",
    f6_desc: "Daily/weekly lead summaries for your business.",

    demo_title: "Chat Demo",
    demo_desc: "Front-end demo. Next we connect real AI backend.",
    demo_placeholder: "Ask: 2BHK under 50L in Tirupati...",
    send_btn: "Send",

    contact_title: "Contact",
    contact_desc: "Add your phone/email later.",
    email_label: "Email:",
    phone_label: "Phone:"
  },

  te: {
    nav_features: "ఫీచర్స్",
    nav_demo: "డెమో",
    nav_contact: "సంప్రదించండి",
    nav_get_started: "ప్రారంభించండి",

    hero_title: "LandX — రియల్ ఎస్టేట్ ఆటోమేషన్ AI",
    hero_desc: "లీడ్స్ సేకరణ, ఆటో రిప్లై, బయ్యర్ క్వాలిఫై, విజిట్ షెడ్యూల్, ఫాలో-అప్స్ — 24/7.",
    try_demo: "డెమో ప్రయత్నించండి",
    see_features: "ఫీచర్స్ చూడండి",

    features_title: "LandX ఆటోమేట్ చేసే పనులు",
    f1_title: "లీడ్ క్యాప్చర్",
    f1_desc: "పేరు, ఫోన్, బడ్జెట్, లొకేషన్ ఆటోమేటిక్‌గా సేకరిస్తుంది.",
    f2_title: "త్వరిత సమాధానాలు",
    f2_desc: "ప్రశ్నలకు సమాధానాలు ఇచ్చి ప్రాపర్టీ వివరాలు పంపిస్తుంది.",
    f3_title: "లీడ్ క్వాలిఫికేషన్",
    f3_desc: "అవసరాలు అర్థం చేసి సీరియస్ కస్టమర్లను ఫిల్టర్ చేస్తుంది.",
    f4_title: "ఫాలో-అప్స్",
    f4_desc: "రిమైండర్లు పంపి కన్వర్షన్ పెంచుతుంది.",
    f5_title: "విజిట్ షెడ్యూలింగ్",
    f5_desc: "టైమ్ స్లాట్స్ సూచించి బుకింగ్‌ను కన్ఫర్మ్ చేస్తుంది.",
    f6_title: "రిపోర్ట్స్",
    f6_desc: "రోజువారీ/వారానికొకసారి లీడ్స్ సమరీ ఇస్తుంది.",

    demo_title: "చాట్ డెమో",
    demo_desc: "ఇది ఫ్రంట్-ఎండ్ డెమో. తర్వాత రియల్ AI బ్యాకెండ్ కనెక్ట్ చేస్తాం.",
    demo_placeholder: "ఉదా: తిరుపతిలో 50 లక్షల లోపు 2BHK...",
    send_btn: "పంపు",

    contact_title: "సంప్రదించండి",
    contact_desc: "తర్వాత మీ ఫోన్/ఈమెయిల్ పెట్టండి.",
    email_label: "ఈమెయిల్:",
    phone_label: "ఫోన్:"
  }
};

function setLanguage(lang){
  const dict = translations[lang] || translations.en;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // placeholder translate
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  localStorage.setItem("landx_lang", lang);
  document.getElementById("langSelect").value = lang;
}

document.getElementById("langSelect").addEventListener("change", (e) => {
  setLanguage(e.target.value);
});

setLanguage(localStorage.getItem("landx_lang") || "en");

// ---- demo chat ----
function addLine(who, text){
  const box = document.getElementById("chatBox");
  const p = document.createElement("p");
  p.innerHTML = `<b>${who}:</b> ${text}`;
  p.style.margin = "8px 0";
  box.appendChild(p);
  box.scrollTop = box.scrollHeight;
}

window.sendMsg = function(){
  const input = document.getElementById("msg");
  const msg = input.value.trim();
  if(!msg) return;

  addLine("You", msg);
  addLine("LandX", "Thanks! Tell me your budget, location, and property type.");
  input.value = "";
}
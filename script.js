(() => {
  const profile = window.PORTFOLIO || {};
  const words = {
    en: {
      navAbout:"About",navSkills:"Skills",navProjects:"Projects",navContact:"Contact",eyebrow:"HELLO, I'M",
      seeWork:"Explore my work",getInTouch:"Get in touch",linkedinProfile:"LinkedIn profile ↗",changePhoto:"Change photo",
      openTo:"Open to opportunities",connectLine:"Let’s connect and share ideas.",stat1:"Curiosity first",stat2:"Commitment to learning",stat3:"Ideas to explore",
      aboutEyebrow:"01 / ABOUT",aboutTitle:'A little about <em>me.</em>',connectLinkedIn:"Connect with me on LinkedIn",
      skillsEyebrow:"02 / MY SKILL",skillsTitle:'My <em>skill.</em>',skillsIntro:"My focus area is Security and Investigations.",
      skillTitle:"Security and Investigations",skillDescription:"An area of interest in careful research, observation, and analysis.",
      projectEyebrow:"03 / SELECTED WORK",projectTitle:'Learning <em>projects.</em>',projectIntro:"Examples and practice projects can be showcased here as you build them.",
      project01:"PROJECT / 01",project02:"PROJECT / 02",projectType1:"WEB DESIGN · DEVELOPMENT",projectName1:"Personal Portfolio",
      projectDesc1:"A bilingual website presenting a personal profile, interests, and selected work.",
      projectType2:"RESEARCH · SECURITY",projectName2:"Security Learning Notes",projectDesc2:"A place to document security concepts, research notes, and practical learning.",
      projectNote:"These are sample entries. Replace them with real projects when you are ready.",
      contactEyebrow:"04 / GET IN TOUCH",contactTitle:'Let’s start a <em>conversation.</em>',emailMe:"Email me",findLinkedIn:"Find me on LinkedIn",
      footerLine:"Built with purpose. Always learning.",language:"LANGUAGE",appearance:"APPEARANCE",light:"Light",dark:"Dark",footerHint:"Choose your preferred language and display mode."
    },
    bn: {
      navAbout:"পরিচিতি",navSkills:"দক্ষতা",navProjects:"প্রজেক্ট",navContact:"যোগাযোগ",eyebrow:"হ্যালো, আমি",
      seeWork:"আমার কাজ দেখুন",getInTouch:"যোগাযোগ করুন",linkedinProfile:"LinkedIn প্রোফাইল ↗",changePhoto:"ছবি পরিবর্তন",
      openTo:"নতুন সুযোগের জন্য আগ্রহী",connectLine:"চলুন যোগাযোগ করি ও ভাবনা বিনিময় করি।",stat1:"কৌতূহলই প্রথম",stat2:"শেখার প্রতি অঙ্গীকার",stat3:"নতুন ভাবনার খোঁজ",
      aboutEyebrow:"০১ / পরিচিতি",aboutTitle:'আমার <em>সম্পর্কে।</em>',connectLinkedIn:"LinkedIn-এ যোগাযোগ করুন",
      skillsEyebrow:"০২ / আমার দক্ষতা",skillsTitle:'আমার <em>দক্ষতা।</em>',skillsIntro:"আমার একমাত্র দক্ষতার ক্ষেত্র Security and Investigations।",
      skillTitle:"নিরাপত্তা ও অনুসন্ধান",skillDescription:"সতর্ক গবেষণা, পর্যবেক্ষণ ও বিশ্লেষণের প্রতি আগ্রহ।",
      projectEyebrow:"০৩ / নির্বাচিত কাজ",projectTitle:'শেখার <em>প্রজেক্ট।</em>',projectIntro:"নতুন কাজ তৈরি হলে এখানে সেগুলোর উদাহরণ ও অনুশীলন তুলে ধরতে পারবে।",
      project01:"প্রজেক্ট / ০১",project02:"প্রজেক্ট / ০২",projectType1:"ওয়েব ডিজাইন · ডেভেলপমেন্ট",projectName1:"ব্যক্তিগত পোর্টফোলিও",
      projectDesc1:"নিজের পরিচয়, আগ্রহ ও নির্বাচিত কাজ তুলে ধরার একটি দ্বিভাষিক ওয়েবসাইট।",
      projectType2:"গবেষণা · নিরাপত্তা",projectName2:"সিকিউরিটি শেখার নোট",projectDesc2:"নিরাপত্তা বিষয়ক ধারণা, গবেষণা নোট এবং ব্যবহারিক শেখার সংগ্রহ।",
      projectNote:"এগুলো নমুনা। প্রস্তুত হলে নিজের বাস্তব প্রজেক্ট দিয়ে পরিবর্তন করো।",
      contactEyebrow:"০৪ / যোগাযোগ",contactTitle:'চলুন কথা <em>বলি।</em>',emailMe:"ইমেইল করুন",findLinkedIn:"LinkedIn-এ যোগাযোগ করুন",
      footerLine:"উদ্দেশ্য নিয়ে তৈরি। শেখা চলমান।",language:"ভাষা",appearance:"দেখার ধরন",light:"সাদা মোড",dark:"কালো মোড",footerHint:"তোমার পছন্দের ভাষা ও ডিসপ্লে মোড বেছে নাও।"
    }
  };

  function applyLanguage(lang) {
    const l = lang === "bn" ? "bn" : "en";
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (words[l][key]) el.innerHTML = words[l][key];
    });
    document.querySelectorAll("[data-profile]").forEach(el => {
      const key = el.dataset.profile;
      const localized = key + (l === "bn" ? "Bn" : "");
      const value = profile[localized] !== undefined ? profile[localized] : profile[key];
      if (value !== undefined) el.textContent = value;
    });
    document.getElementById("english").classList.toggle("selected", l === "en");
    document.getElementById("bangla").classList.toggle("selected", l === "bn");
    document.getElementById("english").setAttribute("aria-pressed", String(l === "en"));
    document.getElementById("bangla").setAttribute("aria-pressed", String(l === "bn"));
    try { localStorage.setItem("portfolio-language", l); } catch (_) {}
  }

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    document.getElementById("light").classList.toggle("selected", t === "light");
    document.getElementById("dark").classList.toggle("selected", t === "dark");
    document.getElementById("light").setAttribute("aria-pressed", String(t === "light"));
    document.getElementById("dark").setAttribute("aria-pressed", String(t === "dark"));
    document.querySelector('meta[name="theme-color"]').content = t === "dark" ? "#081321" : "#ffffff";
    try { localStorage.setItem("portfolio-theme", t); } catch (_) {}
  }

  // Apply the exact LinkedIn URL from config.js to every LinkedIn link on the page.
  document.querySelectorAll("[data-linkedin]").forEach(a => {
    a.href = profile.linkedin || "https://www.linkedin.com/";
  });
  document.querySelectorAll("[data-email]").forEach(a => {
    a.href = profile.email ? "mailto:" + profile.email : "mailto:";
  });
  const name = profile.name || "Your Name";
  document.querySelectorAll(".brand-mark").forEach(el => el.textContent = name.charAt(0).toUpperCase());
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("yearHero").textContent = new Date().getFullYear();
  document.title = name + " | Portfolio";

  document.getElementById("english").addEventListener("click", () => applyLanguage("en"));
  document.getElementById("bangla").addEventListener("click", () => applyLanguage("bn"));
  document.getElementById("light").addEventListener("click", () => applyTheme("light"));
  document.getElementById("dark").addEventListener("click", () => applyTheme("dark"));

  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  // This only previews a photo in the current browser. For a permanent site photo,
  // upload it into assets/ and update the img src in index.html.
  const photoInput = document.getElementById("photoInput");
  const profileImage = document.getElementById("profileImage");
  let previewUrl;
  photoInput.addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    profileImage.src = previewUrl;
  });

  let lang = "en", theme = "light";
  try {
    lang = localStorage.getItem("portfolio-language") || "en";
    theme = localStorage.getItem("portfolio-theme") || "light";
  } catch (_) {}
  applyLanguage(lang);
  applyTheme(theme);
})();
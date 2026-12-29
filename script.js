// 1. Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Persistent Light / Dark Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch {}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {}
});

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

// 3. Mobile Hamburger Menu Drawer
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.classList.toggle("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
    mobileMenuBtn.textContent = isHidden ? "☰" : "✕";
  });

  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.textContent = "☰";
    });
  });
}

// 4. Desktop Parallax on Hero Visual
const heroVisual = document.querySelector(".hero-visual");
if (heroVisual) {
  const dotGrid = heroVisual.querySelector(".dot-grid");
  const orb = heroVisual.querySelector(".portrait-orb");
  const cutout = heroVisual.querySelector(".portrait-cutout");
  const codeCard = heroVisual.querySelector(".floating-code-card");

  heroVisual.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 1024) return;
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (dotGrid) dotGrid.style.transform = `translate(${x * -14}px, ${y * -14}px)`;
    if (orb) orb.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    if (cutout) cutout.style.transform = `translate(${x * 16}px, ${y * 8}px)`;
    if (codeCard) codeCard.style.transform = `translate(${x * -18}px, ${y * -10}px)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    [dotGrid, orb, cutout, codeCard].forEach((el) => {
      if (el) el.style.transform = "";
    });
  });
}

// 5. Skills (No Percentages — Honest 1-Sentence Descriptions)
const skills = [
  { name: "HTML5 & Semantic Markup", desc: "I structure accessible pages with semantic landmarks, modals, and clean metadata." },
  { name: "CSS3 & Responsive Layouts", desc: "I build mobile-friendly interfaces using Grid, Flexbox, variables, and media queries without frameworks." },
  { name: "JavaScript (ES6+)", desc: "I write DOM interactivity, carousels, modals, keyboard navigation, and browser storage logic." },
  { name: "IPv6 & Networking", desc: "I understand IP addressing, subnetting, and routing basics reinforced by IT 104/105 and APNIC training." },
  { name: "SQL & Database Design", desc: "I model relational tables and write queries to store, update, and report application records." },
  { name: "Backend & OOP Logic", desc: "I organize business rules, validation checks, and class-based workflows in server and app projects." },
  { name: "DeepSeek AI & Visual Computing", desc: "I experiment with image preprocessing and inference flows for automated object matching in my capstone." },
  { name: "Systems Integration", desc: "I structure modular folders and service boundaries so separate application parts connect cleanly." },
  { name: "Git, GitHub & Vercel", desc: "I track feature updates with Git commits and publish live web builds automatically through Vercel." },
];

const skillsGrid = document.getElementById("skills-grid");
skills.forEach((s) => {
  const card = document.createElement("article");
  card.className = "skill-card";
  card.innerHTML = `<h3>${s.name}</h3><p>${s.desc}</p>`;
  skillsGrid.appendChild(card);
});

// 6. Scroll Reveal & Active Nav Link
const navLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === id);
      });
    });
  },
  { threshold: 0.25 }
);
document.querySelectorAll(".page-section").forEach((sec) => sectionObserver.observe(sec));

// 7. Recent Works — PPT-Style Bundled Screenshot Decks (.jpeg)
const projects = [
  {
    title: "CSC126-Lost-and-Found",
    modules: "Upload • AI Detection • Claim Matching",
    summary: "Campus lost-and-found web app exploring DeepSeek AI visual matching for reported items.",
    gradient: "linear-gradient(135deg, #312e81 0%, #6d28d9 100%)",
    slides: [
      { image: "projects/lost-and-found-1.jpeg", module: "Dashboard • Concept UI Preview", title: "Detection & Match Overview", description: "Concept preview showing reported campus items, object detection highlights, and live photo match comparison." },
      { image: "projects/lost-and-found-2.jpeg", module: "Visual Detection Module", title: "AI Classification Pipeline", description: "Processes uploaded item images to extract object labels and compare against existing campus reports." },
      { image: "projects/lost-and-found-3.jpeg", module: "Claims Module", title: "Matched Items Dashboard", description: "Lists candidate item matches side by side so owners can verify and request a claim." },
    ],
  },
  {
    title: "Agrifishery Feedback System",
    modules: "Survey Form • Records • Analytics",
    summary: "Web system for collecting and summarizing customer feedback in agrifishery operations.",
    gradient: "linear-gradient(135deg, #065f46 0%, #0284c7 100%)",
    slides: [
      { image: "projects/agrifishery-1.jpeg", module: "Analytics • Concept UI Preview", title: "Satisfaction Dashboard", description: "Concept preview of summary KPIs, category rating charts, and recent feedback submission records." },
      { image: "projects/agrifishery-2.jpeg", module: "Survey Module", title: "Customer Feedback Form", description: "Captures service ratings and comments from clients in a simple, structured form." },
      { image: "projects/agrifishery-3.jpeg", module: "Records Module", title: "Submission Management Table", description: "Stores and organizes submitted responses for quick filtering and staff review." },
    ],
  },
  {
    title: "SecureBank",
    modules: "Auth • Transactions • Ledger Validation",
    summary: "Banking workflow prototype focused on input validation and transaction integrity.",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)",
    slides: [
      { image: "projects/securebank-1.jpeg", module: "Transfer • Concept UI Preview", title: "Balance & Transfer Dashboard", description: "Concept preview of account balances, validated transfer inputs, and a verified transaction ledger." },
      { image: "projects/securebank-2.jpeg", module: "Validation Module", title: "Defensive Input Checks", description: "Checks input values, balance limits, and recipient fields before committing transfers." },
    ],
  },
  {
    title: "IT109 Systems Skeleton",
    modules: "Gateway • Services • Folder Architecture",
    summary: "Modular starter structure prepared for Systems Integration and Architecture 1.",
    gradient: "linear-gradient(135deg, #3730a3 0%, #0ea5e9 100%)",
    slides: [
      { image: "projects/it109-1.jpeg", module: "Architecture • Concept UI Preview", title: "Integration Flow & Endpoints", description: "Concept preview mapping Client, API Gateway, Auth Service, Core Service, and Database connections." },
      { image: "projects/it109-2.jpeg", module: "Integration Module", title: "Endpoint & Module Hand-Off", description: "Demonstrates standardized data exchange between core system components." },
    ],
  },
  {
    title: "RPG Games Engine",
    modules: "Classes • Combat Loop • Inventory",
    summary: "Turn-based RPG exercise practicing object-oriented classes and data structures.",
    gradient: "linear-gradient(135deg, #4c1d95 0%, #be185d 100%)",
    slides: [
      { image: "projects/rpg-1.jpeg", module: "Character Module", title: "Entity & Stat Setup", description: "Defines reusable hero and enemy classes with health, attack, and skill properties." },
      { image: "projects/rpg-2.jpeg", module: "Battle Module", title: "Turn-Based Combat Loop", description: "Manages player actions, state transitions, and inventory usage per battle round." },
    ],
  },
  {
    title: "Personal Portfolio Website",
    modules: "Hero • Decks • Cert Lightbox • Resume",
    summary: "Responsive personal site built with vanilla HTML, CSS, and JavaScript for IT110.",
    gradient: "linear-gradient(135deg, #1e293b 0%, #4f46e5 100%)",
    slides: [
      { image: "projects/portfolio-1.jpeg", module: "Landing & Journey Module", title: "Desktop & Mobile Views", description: "Adapts cleanly across phones and desktops with saved light/dark theme switching." },
      { image: "projects/portfolio-2.jpeg", module: "Credentials Module", title: "Certificate Lightbox & Resume", description: "Displays APNIC and Sololearn certificates and the resume PDF without leaving the page." },
    ],
  },
];

let projectPage = 0;
const perPage = 3;
const totalPages = Math.ceil(projects.length / perPage);
const projectsGrid = document.getElementById("projects-grid");
const dotsContainer = document.getElementById("carousel-dots");

function renderProjects() {
  projectsGrid.innerHTML = "";
  const slice = projects.slice(projectPage * perPage, projectPage * perPage + perPage);

  slice.forEach((proj) => {
    const coverSlide = proj.slides[0];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "deck-card";
    card.setAttribute("aria-label", `Open ${proj.title} slides`);
    card.innerHTML = `
      <div class="deck-card-inner">
        <div class="deck-cover">
          <img
            src="${coverSlide.image}"
            alt="${proj.title} preview"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="deck-cover-fallback" style="background: ${proj.gradient};">
            <strong>${coverSlide.module}</strong>
            <span>${coverSlide.image}</span>
          </div>
        </div>
        <div class="deck-body">
          <div class="deck-module-meta">${proj.modules}</div>
          <h3>${proj.title}</h3>
          <p>${proj.summary}</p>
          <div class="deck-footer">
            <span class="deck-count">${proj.slides.length} slides</span>
            <span class="deck-cta">View Slides →</span>
          </div>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openDeckModal(proj));
    projectsGrid.appendChild(card);
  });

  dotsContainer.innerHTML = "";
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot-btn ${i === projectPage ? "active" : ""}`;
    dot.setAttribute("aria-label", `Works page ${i + 1}`);
    dot.addEventListener("click", () => {
      projectPage = i;
      renderProjects();
    });
    dotsContainer.appendChild(dot);
  }
}

renderProjects();
document.getElementById("prev-projects").addEventListener("click", () => {
  projectPage = (projectPage - 1 + totalPages) % totalPages;
  renderProjects();
});
document.getElementById("next-projects").addEventListener("click", () => {
  projectPage = (projectPage + 1) % totalPages;
  renderProjects();
});

// PPT Deck Modal Controller
const deckModal = document.getElementById("deck-modal");
const deckTitle = document.getElementById("deck-project-title");
const deckCounter = document.getElementById("deck-slide-counter");
const deckImg = document.getElementById("deck-img");
const deckFallback = document.getElementById("deck-fallback");
const deckFallbackLabel = document.getElementById("deck-fallback-label");
const deckFallbackPath = document.getElementById("deck-fallback-path");
const deckModule = document.getElementById("deck-module");
const deckSlideTitle = document.getElementById("deck-slide-title");
const deckSlideDesc = document.getElementById("deck-slide-desc");
const deckThumbs = document.getElementById("deck-thumbs");

let activeDeck = null;
let activeSlideIdx = 0;

function openDeckModal(project) {
  activeDeck = project;
  activeSlideIdx = 0;
  deckTitle.textContent = project.title;
  renderDeckThumbs();
  renderDeckSlide();
  deckModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeDeckModal() {
  deckModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderDeckSlide() {
  if (!activeDeck) return;
  const slide = activeDeck.slides[activeSlideIdx];
  deckCounter.textContent = `Slide ${activeSlideIdx + 1} / ${activeDeck.slides.length}`;
  deckModule.textContent = slide.module;
  deckSlideTitle.textContent = slide.title;
  deckSlideDesc.textContent = slide.description;

  deckFallback.style.display = "none";
  deckImg.style.display = "block";
  deckImg.onerror = () => {
    deckImg.style.display = "none";
    deckFallbackLabel.textContent = `${slide.module} — Add Screenshot`;
    deckFallbackPath.textContent = slide.image;
    deckFallback.style.display = "flex";
  };
  deckImg.src = slide.image;
  deckImg.alt = `${activeDeck.title} — ${slide.title}`;

  deckThumbs.querySelectorAll(".deck-thumb").forEach((btn, idx) => {
    const isActive = idx === activeSlideIdx;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  });
}

function renderDeckThumbs() {
  deckThumbs.innerHTML = "";
  activeDeck.slides.forEach((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "deck-thumb";
    btn.setAttribute("aria-label", `Go to slide ${idx + 1}: ${slide.title}`);
    const thumbImg = document.createElement("img");
    thumbImg.src = slide.image;
    thumbImg.alt = "";
    thumbImg.addEventListener("error", () => {
      btn.textContent = `Slide ${idx + 1}`;
    });
    btn.appendChild(thumbImg);
    btn.addEventListener("click", () => {
      activeSlideIdx = idx;
      renderDeckSlide();
    });
    deckThumbs.appendChild(btn);
  });
}

function prevDeckSlide() {
  if (!activeDeck) return;
  activeSlideIdx = (activeSlideIdx - 1 + activeDeck.slides.length) % activeDeck.slides.length;
  renderDeckSlide();
}

function nextDeckSlide() {
  if (!activeDeck) return;
  activeSlideIdx = (activeSlideIdx + 1) % activeDeck.slides.length;
  renderDeckSlide();
}

document.getElementById("close-deck-modal").addEventListener("click", closeDeckModal);
document.getElementById("deck-prev").addEventListener("click", prevDeckSlide);
document.getElementById("deck-next").addEventListener("click", nextDeckSlide);
deckModal.addEventListener("click", (e) => {
  if (e.target === deckModal) closeDeckModal();
});

// 8. Curriculum Modal
const passedCourses = [
  "CSC 102 — Discrete Structures I",
  "ITE 10 — Introduction to Computing",
  "ITE 11 — Mathematical Applications for ITE",
  "ITE 12 — Fundamentals of Programming",
  "ITE 13 — Intermediate Programming",
  "ITE 14 — Data Structures and Algorithms",
  "ITE 15 — Social & Professional Issues",
  "ITE 16 — Information Management",
  "CSC 104 — Object-Oriented Programming",
  "CSC 106 — Software Engineering 1",
  "IT 104 — Networking 1",
  "IT 105 — Networking 2",
  "IT 106 — Integrative Programming & Tech 1",
  "IS 105 — Organization & Management Concepts",
  "IS 106 — Quantitative Methods",
];

const enrolledCourses = [
  "CSC 126 — Graphics and Visual Computing",
  "IT 107 — Information Assurance and Security 1",
  "IT 108 — Advanced Database Management Systems",
  "IT 109 — Systems Integration and Architecture 1",
  "IT 110 — Web Systems and Technologies",
  "ITE 18 — Applications Dev & Emerging Tech",
  "LIE — Living in the IT Era",
  "LWR — Life and Works of Rizal",
  "SE 105 — Career Readiness 1",
];

const passedList = document.getElementById("passed-courses");
passedCourses.forEach((c) => {
  const li = document.createElement("li");
  li.textContent = c;
  passedList.appendChild(li);
});

const enrolledList = document.getElementById("enrolled-courses");
enrolledCourses.forEach((c) => {
  const li = document.createElement("li");
  li.textContent = c;
  enrolledList.appendChild(li);
});

const curriculumModal = document.getElementById("curriculum-modal");
["nav-curriculum-btn", "mobile-curriculum-btn", "about-curriculum-btn", "social-curriculum-btn"].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener("click", () => {
      curriculumModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  }
});
document.getElementById("close-curriculum-modal").addEventListener("click", () => {
  curriculumModal.classList.add("hidden");
  document.body.style.overflow = "";
});
curriculumModal.addEventListener("click", (e) => {
  if (e.target === curriculumModal) {
    curriculumModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
});

// 9. Resume Modal
const resumeModal = document.getElementById("resume-modal");
["hero-resume-btn", "bottom-resume-btn", "social-resume-btn"].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener("click", () => {
      resumeModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  }
});
document.getElementById("close-resume-modal").addEventListener("click", () => {
  resumeModal.classList.add("hidden");
  document.body.style.overflow = "";
});
resumeModal.addEventListener("click", (e) => {
  if (e.target === resumeModal) {
    resumeModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
});

// 10. Copy Email
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyBtnLabel = document.getElementById("copy-btn-label");
copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.getAttribute("data-email");
  try {
    await navigator.clipboard.writeText(email);
    copyBtnLabel.textContent = "Copied!";
    setTimeout(() => (copyBtnLabel.textContent = "Copy Email"), 2000);
  } catch {
    copyBtnLabel.textContent = email;
  }
});

// 11. Certifications Gallery (5 Verified Credentials) & Messenger-Style Lightbox
const certifications = [
  {
    title: "IPv6 Fundamentals Course",
    issuer: "APNIC Academy",
    date: "January 4, 2026",
    image: "certs/apnic-ipv6.png",
    caption: "Certificate of Achievement • APNIC Academy",
  },
  {
    title: "Front-end for Beginners",
    issuer: "Sololearn • Angular Team at Google",
    date: "November 14, 2026",
    image: "certs/sololearn-frontend.png",
    caption: "Certificate ID: CC-14QI8WBD",
  },
  {
    title: "Introduction to HTML",
    issuer: "Sololearn",
    date: "December 26, 2026",
    image: "certs/sololearn-html.jpg",
    caption: "Certificate ID: CC-KD3RRDRR",
  },
  {
    title: "Introduction to CSS",
    issuer: "Sololearn",
    date: "December 28, 2026",
    image: "certs/sololearn-css.jpg",
    caption: "Certificate ID: CC-T1C6F1LY",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Sololearn",
    date: "December 29, 2026",
    image: "certs/sololearn-js.jpg",
    caption: "Certificate ID: CC-GHDB3RW9",
  },
];

const certsGrid = document.getElementById("certs-grid");
const lightbox = document.getElementById("cert-lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
const lbCaption = document.getElementById("lb-caption");
const lbCounter = document.getElementById("lb-counter");
const lbStage = document.getElementById("lb-stage");
let currentCertIdx = 0;

certifications.forEach((cert, idx) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "cert-card";
  card.setAttribute("aria-label", `View ${cert.title}`);
  card.innerHTML = `
    <div class="cert-thumb-wrap">
      <img
        src="${cert.image}"
        alt="${cert.title}"
        class="cert-thumb"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <div class="cert-fallback">
        <span>Place image at <code>${cert.image}</code></span>
      </div>
    </div>
    <div class="cert-body">
      <h3>${cert.title}</h3>
      <p>${cert.issuer} • ${cert.date}</p>
    </div>
  `;
  card.addEventListener("click", () => openCertLightbox(idx));
  certsGrid.appendChild(card);
});

function updateLightbox() {
  const cert = certifications[currentCertIdx];
  lbImg.classList.remove("zoomed");
  lbImg.src = cert.image;
  lbImg.alt = cert.title;
  lbTitle.textContent = cert.title;
  lbMeta.textContent = `${cert.issuer} • ${cert.date}`;
  lbCaption.textContent = cert.caption;
  lbCounter.textContent = `${currentCertIdx + 1} / ${certifications.length}`;
}

function openCertLightbox(idx) {
  currentCertIdx = idx;
  updateLightbox();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCertLightbox() {
  lightbox.classList.add("hidden");
  lbImg.classList.remove("zoomed");
  document.body.style.overflow = "";
}

function prevCert() {
  currentCertIdx = (currentCertIdx - 1 + certifications.length) % certifications.length;
  updateLightbox();
}

function nextCert() {
  currentCertIdx = (currentCertIdx + 1) % certifications.length;
  updateLightbox();
}

document.getElementById("lb-close").addEventListener("click", closeCertLightbox);
document.getElementById("lb-prev").addEventListener("click", prevCert);
document.getElementById("lb-next").addEventListener("click", nextCert);
document.getElementById("lb-zoom").addEventListener("click", () => lbImg.classList.toggle("zoomed"));
lbImg.addEventListener("click", () => lbImg.classList.toggle("zoomed"));
lbStage.addEventListener("click", (e) => {
  if (e.target === lbStage) closeCertLightbox();
});

// Unified Keyboard Controls for Deck Modal, Lightbox & Overlays
document.addEventListener("keydown", (e) => {
  if (!deckModal.classList.contains("hidden")) {
    if (e.key === "Escape") closeDeckModal();
    if (e.key === "ArrowLeft") prevDeckSlide();
    if (e.key === "ArrowRight") nextDeckSlide();
    return;
  }
  if (!lightbox.classList.contains("hidden")) {
    if (e.key === "Escape") closeCertLightbox();
    if (e.key === "ArrowLeft") prevCert();
    if (e.key === "ArrowRight") nextCert();
    return;
  }
  if (e.key === "Escape") {
    [curriculumModal, resumeModal].forEach((m) => m.classList.add("hidden"));
    document.body.style.overflow = "";
  }
});
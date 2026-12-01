const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const progressBar = document.querySelector("#scroll-progress-bar");
const cursorGlow = document.querySelector(".cursor-glow");
const dialog = document.querySelector(".project-dialog");
const cursorMedia = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
const projectContent = {
  buildmyml: {
    title: "BuildMyML",
    category: "Intelligent prompt-based AutoML framework",
    description: "A multi-agent system that turns natural-language requirements into structured machine-learning project blueprints.",
    metric: "PROMPT → PROJECT BLUEPRINT",
    highlights: [
      "Specialized agents handle requirements, clarification, retrieval, critique, and blueprint generation.",
      "Combines RAG, orchestration, prompt engineering, and state management.",
      "Designed to make the path from an ML idea to a buildable plan easier to navigate."
    ],
    technologies: ["Multi-agent systems", "RAG", "Prompt engineering", "State management"],
    url: "https://github.com/himaparvathia23ec/BUILD-MY-ML"
  },
  aegisai: {
    title: "AegisAI",
    category: "Real-time AI email security",
    description: "An email security system that combines Gmail OAuth, machine-learning phishing classification, and interpretable alerts.",
    metric: "~4 MIN → <10 SEC ALERT LATENCY",
    highlights: [
      "Classifies potentially malicious email with machine learning.",
      "Reduced alert latency from about four minutes to under ten seconds.",
      "Uses SHAP explainability to make model decisions more interpretable."
    ],
    technologies: ["Gmail OAuth", "Machine learning", "SHAP"],
    url: "https://github.com/himaparvathia23ec/AgeisAI-2"
  },
  memory: {
    title: "AR/VR AI-Memory Distortion Simulator",
    category: "Immersive cognitive research",
    description: "A Unity crime-scene simulator for exploring memory distortion in an immersive research setting.",
    metric: "72 FPS · META QUEST 2",
    highlights: [
      "Created an immersive crime-scene simulation for cognitive research.",
      "Optimized the experience to run at 72 FPS on Meta Quest 2.",
      "Reduced frame drops by 40%."
    ],
    technologies: ["Unity", "WebXR", "Meta Quest 2"],
    url: "https://github.com/himaparvathia23ec/AR_CrimeScene"
  },
  fraud: {
    title: "Fraud Sentinel 2.0",
    category: "AI-powered fraud detection",
    description: "A fraud detection dashboard combining tuned classification models, real-time inference, and monitoring.",
    metric: "94.2% F1 SCORE",
    highlights: [
      "Compared Logistic Regression, Random Forest, and XGBoost models.",
      "Reached 94.2% F1 using SMOTE and decision-threshold tuning.",
      "Pairs a real-time inference API with a monitoring dashboard."
    ],
    technologies: ["Scikit-learn", "SMOTE", "XGBoost", "Inference API"],
    url: "https://github.com/himaparvathia23ec/Fraud-Sentinel-2.0"
  }
};

if (cursorMedia.matches) {
  let cursorFrame = 0;
  let pointerActive = false;
  let pointerX = 0;
  let pointerY = 0;

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    pointerActive = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = window.requestAnimationFrame(() => {
      cursorFrame = 0;
      if (!pointerActive) return;
      cursorGlow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      cursorGlow.classList.add("is-visible");
    });
  }, { passive: true });

  const hideCursorGlow = () => {
    pointerActive = false;
    cursorGlow.classList.remove("is-visible");
  };
  window.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) hideCursorGlow();
  }, { passive: true });
  window.addEventListener("blur", hideCursorGlow);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#080a13" : "#f6f5fb";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Theme changes still work when browser storage is unavailable.
  }
}

try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
  }
} catch {
  // Keep the default theme when browser storage is unavailable.
}
setTheme(root.dataset.theme || "dark");

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }
});

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".skill-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".case-study-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectContent[button.dataset.project];
    if (!project) return;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-category").textContent = project.category;
    document.querySelector("#dialog-description").textContent = project.description;
    document.querySelector("#dialog-metric").textContent = project.metric;
    const highlights = document.querySelector("#dialog-highlights");
    highlights.replaceChildren(...project.highlights.map((highlight) => {
      const item = document.createElement("li");
      item.textContent = highlight;
      return item;
    }));
    document.querySelector("#dialog-tags").replaceChildren(...project.technologies.map((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      return tag;
    }));
    const repoLink = document.querySelector("#dialog-repo");
    if (project.url) {
      repoLink.href = project.url;
      repoLink.removeAttribute("aria-disabled");
      repoLink.removeAttribute("tabindex");
    } else {
      repoLink.removeAttribute("href");
      repoLink.setAttribute("aria-disabled", "true");
      repoLink.setAttribute("tabindex", "-1");
    }
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links > a").forEach((link) => {
      if (link.hash === `#${entry.target.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

document.querySelectorAll(".section-heading, .about-copy, .education-card, .project-card, .architecture-card, .timeline-item, .skill-card, .community-card").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

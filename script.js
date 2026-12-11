/* =========================================================
   Rehan — portfolio script (plain JavaScript, no build step)
   ========================================================= */

/* ---------------------------------------------------------
   1. EDIT YOUR DETAILS HERE
   Leave a value as "" until you have it. Empty links show a
   "not added yet" message instead of going somewhere broken.
   --------------------------------------------------------- */
const CONFIG = {
  email: "rehan908575re@gmail.com",
  linkedin: "https://www.linkedin.com/in/rehanalirehan",
  github: "https://github.com/MuhammadRehanAlicode",

  projects: {
    paytogether: {
      github: "https://github.com/MuhammadRehanAlicode/PayTogether",
      demo: "",
      stack: ["Python", "Django", "Django REST Framework", "SQL"],
      stackConfirmed: true
    },
    smartmart: {
      github: "https://github.com/MuhammadRehanAlicode/smartmart-",
      demo: "https://smartstoreapp-production-4faf92f2.up.railway.app/",
      stack: ["Python", "Django", "JavaScript", "REST API", "SQL"],
      stackConfirmed: true
    },
    dkamovers: {
      github: "https://github.com/MuhammadRehanAlicode/DKAMovers",
      demo: "https://muhammadrehanalicode.github.io/DKAMovers/",
      stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
      stackConfirmed: true
    },
    ukrealestate: {
      github: "https://github.com/MuhammadRehanAlicode/uk-real-estate",
      demo: "https://muhammadrehanalicode.github.io/uk-real-estate/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    },
    meezanrealestate: {
      github: "https://github.com/MuhammadRehanAlicode/meezan-real-estate",
      demo: "https://muhammadrehanalicode.github.io/meezan-real-estate/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    },
    poultryos: {
      github: "https://github.com/MuhammadRehanAlicode/Poultry-operating-system",
      demo: "https://muhammadrehanalicode.github.io/Poultry-operating-system/",
      stack: ["React", "JavaScript", "Tailwind CSS", "Vite", "Zod"],
      stackConfirmed: true
    },
    medicore: {
      github: "https://github.com/MuhammadRehanAlicode/MediCore",
      demo: "https://muhammadrehanalicode.github.io/MediCore/",
      stack: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      stackConfirmed: true
    },
    eduvault: {
      github: "https://github.com/MuhammadRehanAlicode/pdfreader1",
      demo: "https://muhammadrehanalicode.github.io/pdfreader1/",
      stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "PDF.js", "IndexedDB"],
      stackConfirmed: true
    },
    fuelstation: {
      github: "https://github.com/MuhammadRehanAlicode/FuelStationSoftware",
      demo: "",
      stack: ["HTML", "JavaScript", "Tailwind CSS", "LocalStorage"],
      stackConfirmed: true
    },
    travelmanagement: {
      github: "https://github.com/MuhammadRehanAlicode/travel_management_system",
      demo: "https://travelmanagementsystem-production-82adceaa.up.railway.app/",
      stack: ["Python", "Django", "Django REST Framework", "SQL", "Tailwind CSS"],
      stackConfirmed: true
    },
    avernergy: {
      github: "https://github.com/MuhammadRehanAlicode/avernergy-solar",
      demo: "https://muhammadrehanalicode.github.io/avernergy-solar/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    },
    doctorportfolio: {
      github: "https://github.com/MuhammadRehanAlicode/Doctor-portfolio",
      demo: "https://muhammadrehanalicode.github.io/Doctor-portfolio/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    },
    clothingbrand: {
      github: "https://github.com/MuhammadRehanAlicode/cothing-modern-website",
      demo: "https://muhammadrehanalicode.github.io/cothing-modern-website/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    },
    collegewebsite: {
      github: "https://github.com/MuhammadRehanAlicode/College-website",
      demo: "https://muhammadrehanalicode.github.io/College-website/",
      stack: ["HTML", "CSS", "JavaScript"],
      stackConfirmed: true
    }
  }
};

const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

/* ---------------------------------------------------------
   2. Helpers
   --------------------------------------------------------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3500);
}

/* Set verified destinations; keep contact placeholders informative. */
function setLink(anchor, url, missingMessage) {
  if (!anchor) return;
  if (!url) {
    if (!missingMessage) {
      anchor.remove();
      return;
    }
    anchor.setAttribute("role", "button");
    anchor.setAttribute("tabindex", "0");
    anchor.classList.add("is-empty");
    anchor.addEventListener("click", () => showToast(missingMessage));
    anchor.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showToast(missingMessage);
      }
    });
    return;
  }
  anchor.href = url;
  if (!url.startsWith("mailto:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
}

/* ---------------------------------------------------------
   3. Projects and contact links from CONFIG
   --------------------------------------------------------- */
function initProjects() {
  $$("[data-project]").forEach((card) => {
    const data = CONFIG.projects[card.dataset.project];
    if (!data) return;
    const tags = $(".tags", card);
    data.stack.forEach((tech) => {
      const item = document.createElement("li");
      item.textContent = tech;
      tags.append(item);
    });
    if (!data.stackConfirmed) {
      const note = document.createElement("li");
      note.className = "tags__note";
      note.textContent = "Stack to be confirmed";
      tags.append(note);
    }

    setLink($('[data-link="github"]', card), data.github);
    setLink($('[data-link="demo"]', card), data.demo);
  });
}

function initProjectFilters() {
  const filters = $$("[data-project-filter]");
  const cards = $$(".project[data-categories]");
  const status = $("#projectsStatus");
  const empty = $("#projectsEmpty");
  const timers = new WeakMap();
  const labels = {
    "full-stack": "Full Stack Development",
    backend: "Backend Development",
    frontend: "Frontend Development",
    management: "Management Systems",
    ai: "AI Applications"
  };

  if (!filters.length || !cards.length) return;

  function applyFilter(value) {
    let visible = 0;
    cards.forEach((card) => {
      clearTimeout(timers.get(card));
      const matches = value === "all" || card.dataset.categories.split(/\s+/).includes(value);
      card.classList.remove("is-leaving", "is-entering");

      if (matches) {
        if (card.hidden) {
          card.hidden = false;
          card.classList.add("is-entering");
          requestAnimationFrame(() => card.classList.remove("is-entering"));
        }
        visible += 1;
      } else if (!card.hidden) {
        card.classList.add("is-leaving");
        timers.set(card, setTimeout(() => {
          card.hidden = true;
          card.classList.remove("is-leaving");
        }, 180));
      }
    });

    const label = labels[value];
    status.textContent = value === "all"
      ? `Showing all ${visible} projects.`
      : `Showing ${visible} ${label} project${visible === 1 ? "" : "s"}.`;
    empty.hidden = visible > 0;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.projectFilter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      applyFilter(value);
    });
  });

  applyFilter("all");
}

function initContactLinks() {
  const entries = {
    email: { url: CONFIG.email && `mailto:${CONFIG.email}`, text: CONFIG.email },
    linkedin: { url: CONFIG.linkedin, text: CONFIG.linkedin },
    github: { url: CONFIG.github, text: CONFIG.github }
  };
  $$("[data-contact]").forEach((anchor) => {
    const { url, text } = entries[anchor.dataset.contact];
    const label = $("b", anchor).textContent;
    $("small", anchor).textContent = text ? text.replace(/^https?:\/\/(www\.)?/, "") : "Not added yet";
    setLink(anchor, url, `${label} hasn't been added yet.`);
  });
}

/* ---------------------------------------------------------
   4. Contact form: validate and email the portfolio owner
   --------------------------------------------------------- */
function initForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  const submitButton = form.querySelector('[type="submit"]');
  const rules = {
    name: (v) => (v.length >= 2 ? "" : "Enter your name (at least 2 characters)."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com."),
    message: (v) => (v.length >= 10 ? "" : "Write a message of at least 10 characters.")
  };

  function validate(field) {
    const error = rules[field.name](field.value.trim());
    field.setAttribute("aria-invalid", String(Boolean(error)));
    $(`#${field.name}Error`).textContent = error;
    return !error;
  }

  const fields = Object.keys(rules).map((key) => form.elements[key]);
  fields.forEach((field) => {
    field.addEventListener("blur", () => field.value && validate(field));
    field.addEventListener("input", () => {
      status.textContent = "";
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });

  function readMessage() {
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      status.textContent = "";
      return null;
    }
    const [name, email, message] = fields.map((field) => field.value.trim());
    return { name, email, message };
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submission = readMessage();
    if (!submission) return;
    if (!CONFIG.email) {
      status.textContent = "No receiving email address has been set up yet. Use Copy message to keep your text.";
      return;
    }

    submitButton.disabled = true;
    status.textContent = "Sending your message…";
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...submission,
          _replyto: submission.email,
          _subject: `Portfolio enquiry from ${submission.name}`,
          _honey: ""
        })
      });
      const result = await response.json();
      if (!response.ok || result.success !== "true" && result.success !== true) {
        throw new Error(result.message || "The email service could not accept the message.");
      }
      form.reset();
      fields.forEach((field) => field.setAttribute("aria-invalid", "false"));
      status.textContent = "Message sent. Thanks for reaching out!";
    } catch (error) {
      status.textContent = "Message could not be sent. Please email " + CONFIG.email + " directly and try again later.";
      console.error("Contact form submission failed:", error);
    } finally {
      submitButton.disabled = false;
    }
  });

  $("#copyMessage").addEventListener("click", async () => {
    const submission = readMessage();
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(`Portfolio enquiry from ${submission.name}\n\n${submission.message}\n\nFrom: ${submission.name}\nReply to: ${submission.email}`);
      status.textContent = "Message copied.";
    } catch (error) {
      status.textContent = "Copying is blocked in this browser. Select your message and copy it manually.";
    }
  });
}

/* ---------------------------------------------------------
   5. Navigation: mobile menu, smooth scroll, active link
   --------------------------------------------------------- */
function initNav() {
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const links = $$("#navMenu a");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = $(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      // keep keyboard focus in step with what is on screen
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      try { history.replaceState(null, "", anchor.getAttribute("href")); } catch (e) { /* file:// */ }
    });
  });

  const sections = links.map((link) => $(link.getAttribute("href")));
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    const probe = window.innerHeight * 0.4;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= probe) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections.length - 1;
    }
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------
   6. Project card tilt
   --------------------------------------------------------- */
function initTilt() {
  if (!finePointer || reducedMotion) return;
  $$(".project").forEach((wrapper) => {
    const card = $(".project__card", wrapper);
    const set = (name, value) => card.style.setProperty(name, value);

    // listen on the untransformed wrapper so the tilt cannot make the edges jitter
    wrapper.addEventListener("pointermove", (event) => {
      const box = wrapper.getBoundingClientRect();
      const x = clamp((event.clientX - box.left) / box.width, 0, 1);
      const y = clamp((event.clientY - box.top) / box.height, 0, 1);
      card.classList.add("is-tilting");
      set("--rx", `${(0.5 - y) * 4}deg`);
      set("--ry", `${(x - 0.5) * 5}deg`);
      set("--px", `${(x - 0.5) * 12}px`);
      set("--py", `${(y - 0.5) * 10}px`);
      set("--sx", `${(0.5 - x) * 36}px`);
      set("--mx", `${x * 100}%`);
      set("--my", `${y * 100}%`);
    });
    wrapper.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      ["--rx", "--ry", "--px", "--py", "--sx"].forEach((name) => card.style.removeProperty(name));
    });
  });
}

/* ---------------------------------------------------------
   7. About illustration: link highlights to 3D layers
   --------------------------------------------------------- */
function initStack() {
  const items = $$(".highlights li");
  const layers = $$(".layer");
  function activate(name) {
    items.forEach((item) => item.classList.toggle("is-active", item.dataset.layer === name));
    layers.forEach((layer) => layer.classList.toggle("is-active", layer.dataset.layer === name));
  }
  items.forEach((item) => {
    ["pointerenter", "focus", "click"].forEach((type) =>
      item.addEventListener(type, () => activate(item.dataset.layer))
    );
  });
  activate("ui");
}

/* ---------------------------------------------------------
   8. GSAP: entrance, scroll reveals, parallax
   Content is visible by default, so if the CDN fails the
   page still works; GSAP only animates *from* hidden states.
   --------------------------------------------------------- */
function initMotion() {
  if (reducedMotion || !window.gsap) return () => {};
  const { gsap, ScrollTrigger } = window;

  // Hero entrance: built paused, played when the loader lifts
  const intro = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
  intro
    .from(".line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
    .from("[data-hero]", { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.09, clearProps: "all" }, "-=0.75")
    .from(".float-card", { scale: 0.6, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.7)" }, 0.9)
    .from(".nav", { autoAlpha: 0, duration: 0.6 }, 0.2);

  if (!ScrollTrigger) return () => intro.play();
  gsap.registerPlugin(ScrollTrigger);

  const reveal = (targets, trigger, vars) =>
    gsap.from(targets, {
      opacity: 0, // not visibility, so keyboard users can still tab to it
      duration: 0.9,
      ease: "power3.out",
      clearProps: "all",
      scrollTrigger: { trigger, start: "top 82%", once: true },
      ...vars
    });

  $$(".title").forEach((title) => reveal(title, title, { y: 40 }));
  reveal(".about__lead", ".about__lead", { y: 30 });
  reveal(".highlights li", ".highlights", { x: -30, stagger: 0.12 });
  $$(".shelf").forEach((shelf) => reveal($$("li", shelf), shelf, { y: 30, scale: 0.9, stagger: 0.07 }));
  $$(".project").forEach((project) => reveal(project, project, { y: 90, scale: 0.96, duration: 1.1 }));
  reveal(".contact__panel", ".contact", { y: 70, scale: 0.97 });

  // The three layers pull apart as the About section scrolls in
  gsap.fromTo(".stack3d__scene", { "--gap": "14px", "--rz": "-66deg" }, {
    "--gap": () => (window.innerWidth <= 600 ? "72px" : "96px"),
    "--rz": "-42deg",
    ease: "none",
    scrollTrigger: { trigger: "#stack3d", start: "top 90%", end: "center 55%", scrub: 0.8, invalidateOnRefresh: true }
  });

  // Parallax
  gsap.to(".aurora", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__copy", { y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
  return () => intro.play();
}

/* Floating HTML cards drift with the pointer, by depth */
function initParallaxCards() {
  if (!finePointer || reducedMotion) return;
  const cards = $$(".float-card");
  let frame = 0;
  window.addEventListener("pointermove", (event) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      cards.forEach((card) => {
        const depth = Number(card.dataset.depth);
        card.style.translate = `${x * depth}px ${y * depth}px`;
      });
    });
  }, { passive: true });
}

/* ---------------------------------------------------------
   9. Three.js hero scene
   --------------------------------------------------------- */
async function initHero3D() {
  const stage = $("#stage");
  const canvas = $("#heroCanvas");
  const THREE = await import(THREE_URL);
  const small = window.matchMedia("(max-width: 760px)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  const COLORS = { blue: 0x2f5bff, violet: 0x7a4dff, orange: 0xff7a2f, cyan: 0x10c4e4 };

  /* --- Environment map: coloured soft boxes that the metal reflects --- */
  function buildEnvironment() {
    const env = new THREE.Scene();
    env.background = new THREE.Color(0xb9bcd8);
    const panel = (color, strength, w, h, x, y, z) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide })
      );
      mesh.position.set(x, y, z);
      mesh.lookAt(0, 0, 0);
      env.add(mesh);
    };
    panel(0xffffff, 2.6, 8, 4, 0, 7, 2);
    panel(COLORS.blue, 2.2, 3, 7, -7, 1, 1);
    panel(COLORS.orange, 2.4, 3, 7, 7, 0, -1);
    panel(COLORS.violet, 2.0, 9, 3, 0, 2, -8);
    panel(0xffffff, 1.2, 5, 3, 2, 1, 8);
    const generator = new THREE.PMREMGenerator(renderer);
    scene.environment = generator.fromScene(env, 0.04).texture;
    generator.dispose();
  }
  buildEnvironment();

  /* --- Lights --- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb7a8e8, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(2, 5, 4);
  scene.add(key);
  [[COLORS.blue, -4, 1.5, 2], [COLORS.orange, 4, -0.5, 1.5], [COLORS.violet, 0, 2.5, -3]].forEach(([color, x, y, z]) => {
    const light = new THREE.PointLight(color, 22, 14);
    light.position.set(x, y, z);
    scene.add(light);
  });

  /* --- Geometry helpers --- */
  function roundedRect(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function slab(w, h, thickness, radius, bevel = 0.025) {
    const geometry = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, radius), {
      depth: thickness - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10
    });
    geometry.center();
    return geometry;
  }
  const flat = (w, h, r, material) => new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(w, h, r), 8), material);
  const standard = (color, metalness, roughness, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });

  /* --- Laptop screen: a canvas texture that types Django REST code --- */
  const CODE = [
    "from rest_framework import viewsets",
    "from .models import Expense",
    "from .serializers import ExpenseSerializer",
    "",
    "class ExpenseViewSet(viewsets.ModelViewSet):",
    "    serializer_class = ExpenseSerializer",
    "",
    "    def get_queryset(self):",
    "        return Expense.objects.filter(",
    "            group__members=self.request.user",
    "        )",
    "",
    "    def perform_create(self, serializer):",
    "        serializer.save(paid_by=self.request.user)"
  ];
  const TOTAL_CHARS = CODE.reduce((sum, line) => sum + line.length + 1, 0);
  const screenCanvas = document.createElement("canvas");
  screenCanvas.width = 1280;
  screenCanvas.height = 800;
  const ctx = screenCanvas.getContext("2d");
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const TOKEN = /(\b(?:from|import|class|def|return)\b)|(\bself\b)|(\b[A-Z]\w*)|(\b\w+(?=\())|(\w+|\s+|.)/g;
  const TOKEN_COLORS = ["#ff9d66", "#c4a7ff", "#5fe0f5", "#86a8ff", "#e8eaff"];

  function drawScreen(count) {
    const bg = ctx.createLinearGradient(0, 0, 1280, 800);
    bg.addColorStop(0, "#191c46");
    bg.addColorStop(1, "#2b1a57");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1280, 800);

    ctx.fillStyle = "rgba(255,255,255,.07)";
    ctx.fillRect(0, 0, 1280, 62);
    ["#ff6b6b", "#ffc43d", "#2fd07a"].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(34 + i * 30, 31, 9, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#cfd3ff";
    ctx.font = "400 24px 'JetBrains Mono', monospace";
    ctx.textBaseline = "middle";
    ctx.fillText("expenses/views.py", 140, 32);

    ctx.font = "400 33px 'JetBrains Mono', monospace";
    let remaining = count;
    let cursor = { x: 108, y: 108 };
    for (let i = 0; i < CODE.length && remaining >= 0; i++) {
      const y = 108 + i * 45;
      const visible = CODE[i].slice(0, remaining);
      ctx.fillStyle = "#6a6fa8";
      ctx.fillText(String(i + 1).padStart(2, " "), 30, y);
      let x = 108;
      for (const match of visible.matchAll(TOKEN)) {
        const group = match.slice(1).findIndex((g) => g !== undefined);
        ctx.fillStyle = TOKEN_COLORS[group];
        ctx.fillText(match[0], x, y);
        x += ctx.measureText(match[0]).width;
      }
      cursor = { x, y };
      remaining -= CODE[i].length + 1;
    }
    ctx.fillStyle = "#ff7a2f";
    ctx.fillRect(cursor.x + 3, cursor.y - 19, 14, 38);

    const barGradient = ctx.createLinearGradient(0, 0, 1280, 0);
    barGradient.addColorStop(0, "#2f5bff");
    barGradient.addColorStop(0.55, "#7a4dff");
    barGradient.addColorStop(1, "#ff7a2f");
    ctx.fillStyle = barGradient;
    ctx.fillRect(0, 744, 1280, 56);
    ctx.fillStyle = "#fff";
    ctx.font = "600 23px 'JetBrains Mono', monospace";
    ctx.fillText("main", 34, 773);
    ctx.fillText("Python", 1140, 773);
    screenTexture.needsUpdate = true;
  }

  /* --- Laptop model --- */
  const W = 4.2, D = 2.8, H = 0.17;
  const rig = new THREE.Group();     // float + pointer rotation
  const laptop = new THREE.Group();  // resting pose
  rig.add(laptop);
  scene.add(rig);

  const aluminium = standard(0xd4d7e6, 0.92, 0.27, { envMapIntensity: 1.15 });
  const darkDeck = standard(0x23253f, 0.5, 0.45);

  const base = new THREE.Mesh(slab(W, D, H, 0.18, 0.035), aluminium);
  base.rotation.x = -Math.PI / 2;
  laptop.add(base);

  const top = H / 2 + 0.002;
  const well = flat(W - 0.42, 1.48, 0.08, standard(0xb4b8cc, 0.8, 0.4));
  well.rotation.x = -Math.PI / 2;
  well.position.set(0, top, -0.34);
  laptop.add(well);

  // Keyboard as one instanced mesh (a single draw call)
  const keyRows = [14, 14, 13, 12];
  const keyCount = keyRows.reduce((a, b) => a + b, 0) + 7;
  const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.035, 1), darkDeck, keyCount);
  const dummy = new THREE.Object3D();
  const rowWidth = W - 0.56;
  let keyIndex = 0;
  function addKey(x, z, width) {
    dummy.position.set(x, top + 0.02, z);
    dummy.scale.set(width, 1, 0.23);
    dummy.updateMatrix();
    keys.setMatrixAt(keyIndex++, dummy.matrix);
  }
  keyRows.forEach((n, row) => {
    const step = rowWidth / n;
    for (let i = 0; i < n; i++) addKey(-rowWidth / 2 + step * (i + 0.5), -0.88 + row * 0.27, step - 0.045);
  });
  let cursorX = -rowWidth / 2;
  [1, 1, 1.2, 4.6, 1.2, 1, 1].forEach((units) => {
    const width = (units / 11) * rowWidth;
    addKey(cursorX + width / 2, 0.2, width - 0.045);
    cursorX += width;
  });
  laptop.add(keys);

  const trackpad = flat(1.45, 0.76, 0.07, standard(0xc3c7da, 0.85, 0.2));
  trackpad.rotation.x = -Math.PI / 2;
  trackpad.position.set(0, top + 0.001, 0.9);
  laptop.add(trackpad);

  // Lid pivots on the back edge: rotation.x = PI/2 is closed, slightly negative is open
  const LID_H = 2.72;
  const lid = new THREE.Group();
  lid.position.set(0, H / 2 + 0.045, -D / 2 + 0.06);
  laptop.add(lid);

  const shell = new THREE.Mesh(slab(W, LID_H, 0.09, 0.18, 0.025), aluminium);
  shell.position.set(0, LID_H / 2, 0);
  lid.add(shell);

  const bezel = flat(W - 0.1, LID_H - 0.1, 0.14, new THREE.MeshStandardMaterial({ color: 0x0f1024, roughness: 0.25, metalness: 0.3 }));
  bezel.position.set(0, LID_H / 2, 0.047);
  lid.add(bezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.28, (W - 0.28) / 1.6),
    new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false })
  );
  screen.position.set(0, LID_H / 2 + 0.01, 0.049);
  lid.add(screen);

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, W * 0.72, 24), darkDeck);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.copy(lid.position);
  laptop.add(hinge);

  // Glowing strip under the front edge
  const glowStrip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.025, 0.02), new THREE.MeshBasicMaterial({ color: COLORS.cyan }));
  glowStrip.position.set(0, -0.01, D / 2 + 0.002);
  laptop.add(glowStrip);

  laptop.position.set(0, -0.75, 0.15);

  /* --- Soft contact shadow and halo (canvas gradients, no shadow maps) --- */
  function radialTexture(inner, outer) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const gradient = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(1, outer);
    g.fillStyle = gradient;
    g.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 3.8),
    new THREE.MeshBasicMaterial({ map: radialTexture("rgba(52,36,130,.38)", "rgba(52,36,130,0)"), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.6;
  scene.add(shadow);

  /* --- Floating code symbols and abstract shapes --- */
  const glossy = (color) => standard(color, 0.35, 0.2, { envMapIntensity: 1.2 });
  const floaters = [];
  function addFloater(object, x, y, z, speed, spin) {
    if (small) {
      x *= 0.86;
      object.scale.setScalar(0.82);
    }
    object.position.set(x, y, z);
    scene.add(object);
    floaters.push({ object, x, y, speed, spin, phase: floaters.length * 1.7 });
  }

  // A code symbol drawn as rounded 3D strokes
  function strokes(paths, color) {
    const group = new THREE.Group();
    const material = glossy(color);
    const up = new THREE.Vector3(0, 1, 0);
    paths.forEach((path) => {
      for (let i = 0; i < path.length - 1; i++) {
        const a = new THREE.Vector3(path[i][0], path[i][1], 0);
        const b = new THREE.Vector3(path[i + 1][0], path[i + 1][1], 0);
        const direction = b.clone().sub(a);
        const piece = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, direction.length(), 4, 12), material);
        piece.position.copy(a).add(b).multiplyScalar(0.5);
        piece.quaternion.setFromUnitVectors(up, direction.normalize());
        group.add(piece);
      }
    });
    return group;
  }
  const brace = (side) =>
    [[0.16, 0.45], [0.02, 0.38], [0, 0.12], [-0.13, 0], [0, -0.12], [0.02, -0.38], [0.16, -0.45]]
      .map(([x, y]) => [x * side + 0.28 * -side, y]);

  const codeSymbol = strokes([[[-0.3, 0.26], [-0.6, 0], [-0.3, -0.26]], [[0.1, 0.38], [-0.1, -0.38]], [[0.3, 0.26], [0.6, 0], [0.3, -0.26]]], COLORS.violet);
  const braces = strokes([brace(1), brace(-1)], COLORS.orange);
  const torus = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.11, 24, 64), glossy(COLORS.blue));
  const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), standard(COLORS.cyan, 0.4, 0.18, { flatShading: true }));
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), glossy(COLORS.orange));
  const cube = new THREE.Mesh(slab(0.36, 0.36, 0.36, 0.08, 0.05), glossy(COLORS.violet));

  addFloater(codeSymbol, -2.35, 1.35, 0.1, 0.8, 0);
  addFloater(braces, 2.55, 0.65, 0.5, 0.65, 0);
  addFloater(torus, 1.35, 2.7, -0.9, 0.9, 0.5);
  addFloater(gem, -2.8, -0.35, 0.3, 0.7, 0.4);
  if (!small) {
    addFloater(orb, 1.4, -1.25, 1.7, 1.1, 0);
    addFloater(cube, -1.6, 2.65, -1.4, 0.75, 0.6);
  }

  /* --- Particles --- */
  const count = small ? 90 : 240;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = Object.values(COLORS).map((c) => new THREE.Color(c));
  for (let i = 0; i < count; i++) {
    positions.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 5 - 1], i * 3);
    const color = palette[i % palette.length];
    colors.set([color.r, color.g, color.b], i * 3);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
    size: 0.09, map: radialTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)"),
    vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false
  }));
  scene.add(particles);

  /* --- Sizing: pull the camera back on narrow stages so nothing is cut off --- */
  let distance = 10;
  function resize() {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const halfWidth = small ? 2.95 : 3.35;
    distance = Math.max((small ? 2.35 : 2.7) / tan, halfWidth / (tan * camera.aspect));
  }

  /* --- Animation state --- */
  const pointer = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0 };
  const OPEN = -0.2, CLOSED = Math.PI / 2;
  let introStart = null;
  let typedShown = -1;
  let running = false;
  let inView = true;
  let elapsed = 0;
  let last = 0;

  function render(time = 0) {
    const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
    last = time;
    elapsed += delta;
    const t = elapsed;

    // 0 → 1 over the opening of the lid
    const since = introStart === null ? 0 : t - introStart;
    const opening = reducedMotion ? 1 : clamp((since - 0.25) / 1.8, 0, 1);
    const eased = 1 - Math.pow(1 - opening, 3);
    const scroll = reducedMotion ? 0 : clamp(window.scrollY / (window.innerHeight || 1), 0, 1);

    const follow = 1 - Math.pow(0.002, delta);
    smooth.x += (pointer.x - smooth.x) * follow;
    smooth.y += (pointer.y - smooth.y) * follow;

    const float = reducedMotion ? 0 : Math.sin(t * 1.1) * 0.09;
    rig.position.y = float + scroll * 0.5;
    rig.rotation.y = -0.4 + smooth.x * 0.38 + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.08) + scroll * 0.9 + (1 - eased) * -0.7;
    rig.rotation.x = 0.04 + smooth.y * 0.12;
    rig.rotation.z = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.012;
    lid.rotation.x = CLOSED + (OPEN - CLOSED) * eased + scroll * 0.35;
    shadow.scale.setScalar(1 - float * 0.5);
    shadow.material.opacity = 1 - float * 1.4 - scroll * 0.5;

    // Type the code, pause on the finished file, then start again
    let typed = TOTAL_CHARS;
    if (!reducedMotion) {
      const cycle = TOTAL_CHARS / 34 + 6;
      typed = Math.min(TOTAL_CHARS, Math.floor((Math.max(0, since - 1.3) % cycle) * 34));
    }
    if (typed !== typedShown) {
      typedShown = typed;
      drawScreen(typed);
    }

    if (!reducedMotion) {
      floaters.forEach((f) => {
        f.object.position.y = f.y + Math.sin(t * f.speed + f.phase) * 0.14;
        f.object.position.x = f.x + smooth.x * 0.12 * (f.object.position.z + 1.5);
        if (f.spin) {
          f.object.rotation.x = t * f.spin;
          f.object.rotation.y = t * f.spin * 0.7;
        } else {
          f.object.rotation.y = Math.sin(t * 0.6 + f.phase) * 0.55;
          f.object.rotation.z = Math.sin(t * 0.4 + f.phase) * 0.12;
        }
      });
      particles.rotation.y = t * 0.025 + smooth.x * 0.08;
    }

    camera.position.set(smooth.x * 0.5, distance * 0.19 - smooth.y * 0.3, distance);
    camera.lookAt(0, 0.12, 0);
    renderer.render(scene, camera);
  }

  /* --- Run only while the hero is visible and the tab is active --- */
  function setRunning() {
    const should = inView && !document.hidden && !reducedMotion;
    if (should === running) return;
    running = should;
    last = 0;
    renderer.setAnimationLoop(should ? render : null);
  }

  new ResizeObserver(() => {
    resize();
    if (!running) render();
  }).observe(stage);

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    setRunning();
  }).observe(stage);
  document.addEventListener("visibilitychange", setRunning);

  if (finePointer && !reducedMotion) {
    window.addEventListener("pointermove", (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
  }

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    stage.classList.remove("is-3d");
  });
  canvas.addEventListener("webglcontextrestored", () => stage.classList.add("is-3d"));

  resize();
  render();
  stage.classList.add("is-3d");
  setRunning();
  // redraw the screen once the web font has arrived
  if (document.fonts) {
    document.fonts.load("33px 'JetBrains Mono'").then(() => {
      typedShown = -1;
      if (!running) render();
    }).catch(() => {});
  }

  return { start: () => { introStart = elapsed; } };
}

/* ---------------------------------------------------------
   10. Boot
   --------------------------------------------------------- */
(function boot() {
  $("#year").textContent = new Date().getFullYear();
  initProjects();
  initContactLinks();
  initForm();
  initNav();
  initTilt();
  initStack();
  const playIntro = initMotion();
  initParallaxCards();
  initProjectFilters();

  const hero = initHero3D().catch((error) => {
    // The CSS laptop stays on screen if WebGL or the CDN is unavailable
    console.warn("3D scene unavailable, showing the CSS version.", error.message);
    return null;
  });

  // Lift the loader when the scene is ready, but never wait more than 3.5s
  const timeout = new Promise((resolve) => setTimeout(resolve, 3500));
  Promise.race([hero, timeout]).then(() => {
    $("#loader").classList.add("is-done");
    playIntro();
    hero.then((scene) => scene && scene.start());
  });
})();

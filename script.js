document.addEventListener("DOMContentLoaded", () => {
  /* ==================== 1. 3D CUBE PRELOADER ==================== */
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => preloader.classList.add("is-hidden"), 650);
  });

  /* ==================== 2. 3D STARFIELD & GITHUB HEATMAP ==================== */
  initStarfield3D();
  initGitHubHeatmap();

  /* ==================== 3. HEADER & SLIDE-OUT DRAWER ==================== */
  const header = document.getElementById("siteHeader");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 36);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const setDrawerState = (open) => {
    navDrawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    navDrawer.setAttribute("aria-hidden", String(!open));
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuOpenBtn.addEventListener("click", () => setDrawerState(true));
  menuCloseBtn.addEventListener("click", () => setDrawerState(false));
  drawerBackdrop.addEventListener("click", () => setDrawerState(false));
  document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", () => setDrawerState(false)));

  /* ==================== 4. HERO ROTATING ROLE ==================== */
  const roleEl = document.getElementById("rotatingRole");
  const roles = ["Full-Stack Developer", "AI & RAG Engineer", "MERN & Spring Boot", "TCS Prime Select"];
  let roleIndex = 0;
  setInterval(() => {
    roleEl.classList.add("is-changing");
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleEl.textContent = roles[roleIndex];
      roleEl.classList.remove("is-changing");
    }, 360);
  }, 3000);

  /* ==================== 5. 3D TROPHY, CONFETTI, 3D TECH MESH & SKILLS ==================== */
  initTrophy3D();
  document.getElementById("celebrateBtn").addEventListener("click", launchConfettiBurst);
  initTechMesh3D();
  initSkillsCatalog();
  initTiltCards();

  /* ==================== 6. 3D FLIP CERTS (MOBILE TAP) ==================== */
  document.querySelectorAll(".cert-flip-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      card.classList.toggle("is-flipped");
    });
  });

  /* ==================== 7. CASE-STUDY MODAL & RESUME PREVIEW MODAL ==================== */
  initProjectModal();
  initResumeModal();

  /* ==================== 8. SOCIAL WORK HOVER & CLICK REVEAL ==================== */
  initSocialWorkReveal();

  /* ==================== 9. WEB3FORMS CONTACT FORM ==================== */
  initContactForm();

  /* ==================== 10. CTRL+K COMMAND PALETTE & RESUME ASSISTANT ==================== */
  initCommandPalette();
  initPortfolioAssistant();

  /* ==================== 11. SCROLL PROGRESS, REVEAL, COPY & CURSOR ==================== */
  const scrollBtn = document.getElementById("scrollProgressBtn");
  const progressBar = document.getElementById("progressBar");
  const progressValue = document.getElementById("progressValue");
  const circumference = 2 * Math.PI * 24;
  progressBar.style.strokeDasharray = circumference;

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    progressBar.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    progressValue.textContent = `${pct}%`;
    scrollBtn.classList.toggle("is-visible", scrollTop > 180);
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
  scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      const status = btn.querySelector(".copy-status");
      try {
        await navigator.clipboard.writeText(val);
        if (status) {
          status.textContent = "Copied!";
          setTimeout(() => (status.textContent = "Copy"), 1800);
        }
      } catch {
        window.location.href = `mailto:${val}`;
      }
    });
  });

  initCustomCursor();

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (navDrawer.classList.contains("is-open")) setDrawerState(false);
      closeProjectModal();
      closeResumeModal();
      closeCommandPalette();
    }
  });
});

/* ==========================================================================
   3D STARFIELD BACKGROUND
   ========================================================================== */
function initStarfield3D() {
  const canvas = document.getElementById("starfieldCanvas");
  const ctx = canvas.getContext("2d");
  const stars = [];
  let width = 0, height = 0, targetX = 0, targetY = 0, mouseX = 0, mouseY = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 140; i++) {
    stars.push({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1200 + 80,
      hue: Math.random() < 0.7 ? 210 : Math.random() < 0.5 ? 45 : 265
    });
  }

  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 90;
    targetY = (e.clientY / window.innerHeight - 0.5) * 60;
  });

  (function render() {
    ctx.clearRect(0, 0, width, height);
    const centerX = width / 2 + mouseX * 0.18;
    const centerY = height / 2 + mouseY * 0.18;
    const glow = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, Math.max(width, height) * 0.72);
    glow.addColorStop(0, "rgba(116, 78, 38, 0.075)");
    glow.addColorStop(0.42, "rgba(28, 30, 39, 0.025)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    if (!document.body.classList.contains("reduced-motion")) {
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
    }
    for (const s of stars) {
      if (!document.body.classList.contains("reduced-motion")) s.z -= 1.05;
      if (s.z <= 20) {
        s.z = 1200;
        s.x = (Math.random() - 0.5) * 1600;
        s.y = (Math.random() - 0.5) * 1000;
      }
      const scale = 420 / s.z;
      const sx = width / 2 + (s.x - mouseX) * scale;
      const sy = height / 2 + (s.y - mouseY) * scale;
      if (sx >= -10 && sx <= width + 10 && sy >= -10 && sy <= height + 10) {
        const depth = Math.min(1, (1200 - s.z) / 900);
        const streak = 3 + depth * 18;
        const dx = sx - centerX;
        const dy = sy - centerY;
        const length = Math.hypot(dx, dy) || 1;
        const tx = sx + (dx / length) * streak;
        const ty = sy + (dy / length) * streak;
        const hue = s.hue === 210 ? 198 : s.hue === 265 ? 274 : 38;

        ctx.beginPath();
        ctx.moveTo(sx - (dx / length) * 1.5, sy - (dy / length) * 1.5);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = `hsla(${hue}, 72%, 82%, ${0.12 + depth * 0.48})`;
        ctx.lineWidth = Math.max(0.35, scale * 0.9);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `hsla(${hue}, 78%, 88%, ${0.35 + depth * 0.55})`;
        ctx.arc(sx, sy, Math.max(0.45, scale * 1.15), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(render);
  })();
}

/* ==========================================================================
   GITHUB CONTRIBUTION HEATMAP PREVIEW
   ========================================================================== */
function initGitHubHeatmap() {
  const container = document.getElementById("ghHeatmap");
  if (!container) return;
  container.setAttribute("aria-label", "GitHub activity placeholder");
}

/* ==========================================================================
   INTERACTIVE 3D GOLD TROPHY & CONFETTI
   ========================================================================== */
function initTrophy3D() {
  const canvas = document.getElementById("trophyCanvas");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 360;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  let rotY = 0.4, rotX = 0.16, dragging = false, lastX = 0, lastY = 0;
  const profile = [[-72, 54], [-46, 48], [-18, 36], [8, 16], [22, 11], [48, 12], [60, 26], [74, 42], [90, 52], [104, 56]];
  const SEG = 24;

  const project = (x, y, z) => {
    const cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX);
    const x1 = x * cY - z * sY, z1 = x * sY + z * cY;
    const y2 = y * cX - z1 * sX, z2 = y * sX + z1 * cX;
    const scale = 420 / (420 + z2 + 240);
    return { x: size / 2 + x1 * scale, y: size / 2 + 12 + y2 * scale, z: z2 };
  };

  canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.012;
    rotX = Math.max(-0.45, Math.min(0.6, rotX + (e.clientY - lastY) * 0.008));
    lastX = e.clientX; lastY = e.clientY;
  });
  canvas.addEventListener("pointerup", () => (dragging = false));
  canvas.addEventListener("pointercancel", () => (dragging = false));

  (function drawFrame(time) {
    ctx.clearRect(0, 0, size, size);
    if (!dragging && !document.body.classList.contains("reduced-motion")) rotY += 0.011;

    const glow = ctx.createRadialGradient(size / 2, size * 0.56, 12, size / 2, size * 0.56, 145);
    glow.addColorStop(0, "rgba(245, 183, 59, 0.24)");
    glow.addColorStop(1, "rgba(245, 183, 59, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    const faces = [];
    for (let i = 0; i < profile.length - 1; i++) {
      const [y0, r0] = profile[i], [y1, r1] = profile[i + 1];
      for (let s = 0; s < SEG; s++) {
        const a0 = (s / SEG) * Math.PI * 2, a1 = ((s + 1) / SEG) * Math.PI * 2;
        const p0 = project(Math.cos(a0) * r0, y0, Math.sin(a0) * r0);
        const p1 = project(Math.cos(a1) * r0, y0, Math.sin(a1) * r0);
        const p2 = project(Math.cos(a1) * r1, y1, Math.sin(a1) * r1);
        const p3 = project(Math.cos(a0) * r1, y1, Math.sin(a0) * r1);
        const light = Math.max(0.18, Math.cos((a0 + a1) / 2 + rotY - 0.65) * 0.5 + 0.55);
        faces.push({
          pts: [p0, p1, p2, p3],
          z: (p0.z + p1.z + p2.z + p3.z) / 4,
          fill: i >= profile.length - 2 ? `hsl(40,58%,${Math.round(14 + light * 22)}%)` : `hsl(43,92%,${Math.round(28 + light * 40)}%)`
        });
      }
    }
    faces.sort((a, b) => b.z - a.z);
    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(f.pts[0].x, f.pts[0].y);
      ctx.lineTo(f.pts[1].x, f.pts[1].y);
      ctx.lineTo(f.pts[2].x, f.pts[2].y);
      ctx.lineTo(f.pts[3].x, f.pts[3].y);
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
    }

    [-1, 1].forEach((side) => {
      ctx.beginPath();
      for (let t = 0; t <= 16; t++) {
        const angle = -Math.PI * 0.48 + (t / 16) * Math.PI * 0.96;
        const pt = project(side * (46 + Math.cos(angle) * 26), -30 + Math.sin(angle) * 28, 0);
        t === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "#f5b73b"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
    });

    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const pt = project(Math.cos(a) * 98, Math.sin(a) * 83 - 24, Math.sin(a) * 32);
      i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = "rgba(250, 204, 21, 0.55)"; ctx.lineWidth = 2; ctx.stroke();

    const bob = Math.sin(time * 0.003) * 8, cAngle = time * 0.0018;
    const top = project(0, -112 + bob, 0), bot = project(0, -76 + bob, 0);
    const ringPts = [0, 1, 2, 3].map((k) => project(Math.cos(cAngle + (k * Math.PI) / 2) * 16, -94 + bob, Math.sin(cAngle + (k * Math.PI) / 2) * 16));
    for (let k = 0; k < 4; k++) {
      const next = ringPts[(k + 1) % 4];
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(ringPts[k].x, ringPts[k].y); ctx.lineTo(next.x, next.y); ctx.closePath();
      ctx.fillStyle = k % 2 === 0 ? "rgba(56,189,248,0.82)" : "rgba(125,211,252,0.65)"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(bot.x, bot.y); ctx.lineTo(ringPts[k].x, ringPts[k].y); ctx.lineTo(next.x, next.y); ctx.closePath();
      ctx.fillStyle = k % 2 === 0 ? "rgba(14,165,233,0.72)" : "rgba(56,189,248,0.52)"; ctx.fill();
    }
    requestAnimationFrame(drawFrame);
  })(0);
}

function launchConfettiBurst() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#facc15", "#f59e0b", "#38bdf8", "#ff2e63", "#a78bfa", "#4ade80"];
  const pieces = Array.from({ length: 120 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
    y: window.innerHeight * 0.58,
    vx: (Math.random() - 0.5) * 14,
    vy: -(Math.random() * 13 + 6),
    w: Math.random() * 8 + 5,
    h: Math.random() * 5 + 3,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.28,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));

  (function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.34; p.rot += p.vRot; p.life -= 0.011;
      if (p.life > 0) {
        active = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    }
    active ? requestAnimationFrame(step) : ctx.clearRect(0, 0, canvas.width, canvas.height);
  })();
}

/* ==========================================================================
   INTERACTIVE 3D NEURAL TECH MESH & SEARCHABLE SKILLS
   ========================================================================== */
function initTechMesh3D() {
  const canvas = document.getElementById("techMeshCanvas");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 340, H = 300;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const labels = ["React", "Java", "RAG", "Node", "Spring", "PyTorch", "AWS", "Docker"];
  const colors = ["#38bdf8", "#a78bfa", "#4ade80", "#f5b73b", "#ff2e63"];
  const N = 46, R = 104, golden = Math.PI * (3 - Math.sqrt(5));
  const points = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = golden * i;
    return { x: Math.cos(t) * r * R, y: y * R, z: Math.sin(t) * r * R, color: colors[i % colors.length], label: i % 5 === 0 ? labels[Math.floor(i / 5) % labels.length] : null };
  });

  const edges = [];
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      if (Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y, points[i].z - points[j].z) < 74) edges.push([i, j]);
    }
  }

  let rotY = 0, rotX = 0.28, dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (!dragging) return; rotY += (e.clientX - lastX) * 0.011; rotX += (e.clientY - lastY) * 0.011; lastX = e.clientX; lastY = e.clientY; });
  canvas.addEventListener("pointerup", () => (dragging = false));
  canvas.addEventListener("pointercancel", () => (dragging = false));

  (function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!dragging && !document.body.classList.contains("reduced-motion")) rotY += 0.0065;
    const cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX);
    const proj = points.map((p) => {
      const x1 = p.x * cY - p.z * sY, z1 = p.x * sY + p.z * cY;
      const y2 = p.y * cX - z1 * sX, z2 = p.y * sX + z1 * cX;
      const scale = 340 / (340 + z2 + 120);
      return { x: W / 2 + x1 * scale, y: H / 2 + y2 * scale, z: z2, scale, color: p.color, label: p.label };
    });

    for (const [a, b] of edges) {
      const pA = proj[a], pB = proj[b];
      ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y);
      ctx.strokeStyle = `rgba(96,165,250,${Math.max(0.06, Math.min(0.42, (140 - (pA.z + pB.z) / 2) / 360))})`;
      ctx.lineWidth = 1; ctx.stroke();
    }

    for (const p of [...proj].sort((a, b) => b.z - a.z)) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, (p.label ? 5.2 : 3.2) * p.scale, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0.22, Math.min(1, (140 - p.z) / 220));
      ctx.fill();
      if (p.label && p.z < 10) {
        ctx.font = "600 10.5px Inter, sans-serif"; ctx.fillStyle = "#f8fafc"; ctx.fillText(p.label, p.x + 8, p.y + 3);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  })();
}

function initSkillsCatalog() {
  const catalog = [
    { id: "languages", title: "Programming Languages", color: "#38bdf8", skills: ["Java", "Python", "JavaScript", "C", "SQL", "HTML", "CSS"] },
    { id: "frontend", title: "Frontend Development", color: "#a78bfa", skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design", "UI/UX Optimization"] },
    { id: "backend", title: "Backend Architecture", color: "#4ade80", skills: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "Authentication & Authorization", "MVC Architecture"] },
    { id: "databases", title: "Databases", color: "#fbbf24", skills: ["MongoDB", "MySQL"] },
    { id: "aiml", title: "AI & Machine Learning", color: "#f472b6", skills: ["Machine Learning", "NLP", "RAG", "LangChain", "Semantic Search", "Vector Embeddings", "Image Processing", "PyTorch", "Neural Networks", "CNN", "Scikit-learn"] },
    { id: "cloud", title: "Tools & Cloud Platforms", color: "#2dd4bf", skills: ["Git", "GitHub", "Docker", "Kubernetes", "Jenkins", "AWS", "Microsoft Azure"] },
    { id: "data", title: "Data Analysis & Mathematics", color: "#fb923c", skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Linear Algebra", "Probability & Statistics", "Hypothesis Testing"] }
  ];

  const grid = document.getElementById("skillsGrid");
  const searchInput = document.getElementById("skillSearch");
  const tabs = document.querySelectorAll(".skill-tab");
  const badge = document.getElementById("skillCountBadge");
  let activeCategory = "all", query = "";

  const render = () => {
    const q = query.trim().toLowerCase();
    let count = 0;
    const filtered = catalog
      .filter((c) => activeCategory === "all" || c.id === activeCategory)
      .map((c) => ({ ...c, skills: q ? c.skills.filter((s) => s.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) : c.skills }))
      .filter((c) => c.skills.length > 0);
    filtered.forEach((c) => (count += c.skills.length));
    badge.textContent = `• ${count} Verified Technologies`;

    grid.innerHTML = filtered.length
      ? filtered.map((cat) => `
          <article class="skill-cat-card">
            <div class="skill-cat-head">
              <h4 class="skill-cat-title"><span class="skill-cat-dot" style="background:${cat.color}"></span>${cat.title}</h4>
              <span class="skill-cat-count">${cat.skills.length} skills</span>
            </div>
            <div class="skill-pills">${cat.skills.map((s) => `<span class="skill-pill">${s}</span>`).join("")}</div>
            <p class="skill-cat-foot">Verified in academic / projects</p>
          </article>`).join("")
      : `<div class="skills-empty">No matching skills found for "${query}". Try "Spring Boot", "RAG", or "Docker".</div>`;
  };

  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
    t.classList.add("is-active"); t.setAttribute("aria-selected", "true");
    activeCategory = t.dataset.cat; render();
  }));
  searchInput.addEventListener("input", (e) => { query = e.target.value; render(); });
  render();
}

/* ==========================================================================
   3D TILT CARDS
   ========================================================================== */
function initTiltCards() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const maxTilt = Number(card.dataset.tiltMax) || 10;
    card.addEventListener("mousemove", (e) => {
      if (document.body.classList.contains("reduced-motion")) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const rotY = (x / rect.width - 0.5) * maxTilt * 2;
      const rotX = -(y / rect.height - 0.5) * maxTilt * 2;
      card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });
}

/* ==========================================================================
   TABBED CASE-STUDY PROJECT MODAL (ARCHITECTURE + DEMO + CREDENTIALS)
   ========================================================================== */
const projectData = {
  placement: {
    tag: "MERN STACK EDTECH PLATFORM",
    title: "Automated Placement Preparation Portal",
    desc: "Centralized placement readiness platform combining DSA coding drills, aptitude modules, mock tests, and personalized analytics.",
    highlights: [
      "Deployed full-stack MERN architecture with responsive React.js dashboards.",
      "Implemented JWT authentication, role guards, and protected REST CRUD endpoints.",
      "Built score tracking, attempt histories, and topic-level progress charts."
    ],
    stack: ["MERN Stack", "MongoDB", "Node.js", "Express.js", "React.js", "REST APIs"],
    arch: [
      { name: "React SPA", sub: "Dashboards & Mock Tests" },
      { name: "Express REST API", sub: "JWT Auth & Validation" },
      { name: "MongoDB Atlas", sub: "Users, Tests & Analytics" }
    ],
    demoVideo: "",
    demoNote: "Add a 25s muted walkthrough clip (e.g. demos/placement.mp4) so recruiters see the dashboard immediately without waiting for Render cold starts.",
    credentials: { email: "demo.student@placementportal.app", pass: "Demo@2026" },
    challenges: [
      { title: "Preventing Timer Drift in Mock Tests", text: "Synced exam countdowns against server timestamps so page refreshes cannot reset remaining test duration." },
      { title: "Fast Analytics Aggregation", text: "Used indexed MongoDB aggregation pipelines to compute topic-wise accuracy without slow client-side loops." }
    ],
    codeUrl: "https://github.com/",
    demoUrl: "https://github.com/"
  },
  sales: {
    tag: "PYTHON MACHINE LEARNING SYSTEM",
    title: "Sales Forecasting System",
    desc: "Predictive analytics system for estimating future sales trends using machine-learning models and MongoDB-backed reporting.",
    highlights: [
      "Forecasts sales trends with XGBoost, Random Forest, and Prophet.",
      "Compares predictive models and surfaces forecasting insights.",
      "Uses data visualization and MongoDB-backed reporting."
    ],
    stack: ["Python", "Machine Learning", "XGBoost", "Random Forest", "Prophet", "MongoDB"],
    arch: [
      { name: "Sales Data", sub: "Cleaning & Feature Engineering" },
      { name: "ML Training", sub: "XGBoost + Random Forest" },
      { name: "Time-Series Forecast", sub: "Prophet" },
      { name: "MongoDB + Visualization", sub: "Insights & Reports" }
    ],
    demoVideo: "",
    demoNote: "Add a verified demo recording showing sales inputs, model comparison, and forecast visualization.",
    credentials: null,
    challenges: [
      { title: "Seasonal Trend Modeling", text: "Uses time-series decomposition and appropriate lag features to separate recurring seasonality from longer-term growth." },
      { title: "Model Selection", text: "Compares multiple regression and time-series approaches instead of relying on one model without baseline validation." }
    ],
    codeUrl: "#",
    demoUrl: "#"
  },
  admission: {
    tag: "FULL-STACK AI APPLICATION",
    title: "AI-Powered College Admission Enquiry System",
    desc: "Context-aware institutional enquiry assistant powered by Retrieval-Augmented Generation (RAG) and semantic vector search.",
    highlights: [
      "Indexed institutional handbooks with vector embeddings and LangChain retrieval.",
      "Connected React.js chat frontend to Node.js, Express.js, and MongoDB APIs.",
      "Grounded responses directly in retrieved official documents to curb hallucinations."
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "LangChain", "RAG", "REST APIs"],
    arch: [
      { name: "React Chat UI", sub: "Student Query Input" },
      { name: "Express API", sub: "Orchestration & Logs" },
      { name: "LangChain RAG", sub: "Embeddings + Top-K Search" },
      { name: "MongoDB + Vector Store", sub: "Docs & Query Analytics" }
    ],
    demoVideo: "",
    demoNote: "Drop a 20s screen capture (demos/admission-rag.mp4) showing a real student admission query answered with retrieved citations.",
    credentials: null,
    challenges: [
      { title: "Reducing Hallucinations on Fee & Cutoff Queries", text: "Tuned document chunk sizes with overlap and enforced strict context-grounded prompting so out-of-scope questions fall back safely." },
      { title: "Low-Latency Query Flow", text: "Decoupled document ingestion/embedding from live chat inference so student queries only run lightweight top-K vector lookup." }
    ],
    codeUrl: "https://github.com/",
    demoUrl: "https://github.com/"
  },
  fraud: {
    tag: "AI COMPUTER VISION + FULL-STACK",
    title: "Automated Vehicle Insurance Fraud Detection",
    desc: "Automated insurance verification workflow uniting a MERN web dashboard with a Python Flask CNN service evaluating vehicle damage images.",
    highlights: [
      "Integrated a Python Flask CNN inference API for automated claim photo inspection.",
      "Built claim intake, fraud confidence scoring, and adjuster review dashboards.",
      "Documented system architecture, component interaction, and MongoDB audit trails."
    ],
    stack: ["React.js", "Node.js", "MongoDB", "Python Flask", "CNN", "Image Processing"],
    arch: [
      { name: "React Adjuster UI", sub: "Claim & Photo Upload" },
      { name: "Node.js Gateway", sub: "Validation & Routing" },
      { name: "Python Flask CNN", sub: "Damage Verification" },
      { name: "MongoDB", sub: "Claims & Risk Audit Logs" }
    ],
    demoVideo: "",
    demoNote: "Add a short walkthrough clip (demos/fraud-cnn.mp4) showing claim photo upload, CNN confidence output, and adjuster review.",
    credentials: null,
    challenges: [
      { title: "Polyglot Service Communication (Node + Flask)", text: "Standardized multipart image forwarding and strict JSON prediction contracts between Express and Flask for predictable error handling." },
      { title: "Human-in-the-Loop Flagging", text: "Returned confidence scores instead of opaque binary labels so insurance adjusters can prioritize borderline claims." }
    ],
    codeUrl: "https://github.com/",
    demoUrl: "#replace-with-drive-link"
  }
};

let activeProjectKey = null;

function openProjectCaseStudy(key) {
  const data = projectData[key];
  if (!data) return;
  activeProjectKey = key;

  document.getElementById("modalTag").textContent = data.tag;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalCodeLink").href = data.codeUrl;
  document.getElementById("modalDemoLink").href = data.demoUrl;

  document.querySelectorAll(".modal-tab").forEach((t, i) => t.classList.toggle("is-active", i === 0));
  renderProjectModalTab("overview");

  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("modalBackdrop");
  modal.classList.add("is-open");
  backdrop.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderProjectModalTab(tab) {
  const data = projectData[activeProjectKey];
  const panel = document.getElementById("modalPanel");
  if (!data || !panel) return;

  if (tab === "overview") {
    panel.innerHTML = `
      <p class="modal-desc">${data.desc}</p>
      <p class="proj-feat-label">KEY DELIVERABLES:</p>
      <ul class="proj-features">${data.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      <div class="proj-tags">${data.stack.map((s) => `<span>${s}</span>`).join("")}</div>`;
  } else if (tab === "architecture") {
    panel.innerHTML = `
      <p class="modal-desc" style="margin-bottom:14px;">End-to-end request &amp; data pipeline:</p>
      <div class="arch-flow">
        ${data.arch.map((n, idx) => `
          <div class="arch-node"><strong>${n.name}</strong><small>${n.sub}</small></div>
          ${idx < data.arch.length - 1 ? '<span class="arch-arrow" aria-hidden="true">&rarr;</span>' : ""}`).join("")}
      </div>`;
  } else if (tab === "demo") {
    const credsHtml = data.credentials
      ? `<div class="demo-cred-box">
           <p>ONE-CLICK DEMO LOGIN CREDENTIALS (CLICK TO COPY)</p>
           <div class="cred-row">
             <button type="button" class="cred-copy" data-cred="${data.credentials.email}">Email: ${data.credentials.email}</button>
             <button type="button" class="cred-copy" data-cred="${data.credentials.pass}">Password: ${data.credentials.pass}</button>
           </div>
         </div>`
      : "";
    panel.innerHTML = `
      <div class="demo-slot">
        ${data.demoVideo ? `<video src="${data.demoVideo}" autoplay muted loop playsinline controls></video>` : `<p style="color:#e2e8f0;font-weight:600;">20&ndash;30s Muted Walkthrough Slot</p><p class="modal-desc" style="margin-top:6px;">${data.demoNote}</p>`}
      </div>
      ${credsHtml}`;
    panel.querySelectorAll(".cred-copy").forEach((b) => {
      b.addEventListener("click", async () => {
        const orig = b.textContent;
        try { await navigator.clipboard.writeText(b.dataset.cred); b.textContent = "Copied!"; setTimeout(() => (b.textContent = orig), 1400); } catch {}
      });
    });
  } else if (tab === "challenges") {
    panel.innerHTML = data.challenges
      .map((c) => `<div class="challenge-item"><strong>${c.title}</strong><p>${c.text}</p></div>`)
      .join("");
  }
}

function initProjectModal() {
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectCaseStudy(btn.dataset.openProject));
  });
  document.querySelectorAll(".modal-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll(".modal-tab").forEach((t) => t.classList.remove("is-active"));
      tabBtn.classList.add("is-active");
      renderProjectModalTab(tabBtn.dataset.tab);
    });
  });
  document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeProjectModal);
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("modalBackdrop");
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   INLINE RESUME PDF PREVIEW MODAL
   ========================================================================== */
function initResumeModal() {
  const openBtn = document.getElementById("openResumePreviewBtn");
  const modal = document.getElementById("resumeModal");
  const backdrop = document.getElementById("resumeModalBackdrop");
  const closeBtn = document.getElementById("resumeModalClose");

  openBtn.addEventListener("click", () => {
    modal.classList.add("is-open");
    backdrop.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
  closeBtn.addEventListener("click", closeResumeModal);
  backdrop.addEventListener("click", closeResumeModal);
}

function closeResumeModal() {
  const modal = document.getElementById("resumeModal");
  const backdrop = document.getElementById("resumeModalBackdrop");
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   SOCIAL WORK HOVER & CLICK REVEAL (IMAGES STRICTLY HIDDEN BY DEFAULT)
   ========================================================================== */
function initSocialWorkReveal() {
  const rows = Array.from(document.querySelectorAll(".sw-row"));
  if (!rows.length) return;

  const hoverCard = document.getElementById("swHoverCard");
  const hoverInner = document.getElementById("swHoverInner");
  const hoverImg = document.getElementById("swHoverImg");
  const hoverTitle = document.getElementById("swHoverTitle");
  const hoverMeta = document.getElementById("swHoverMeta");

  const modal = document.getElementById("swModal");
  const backdrop = document.getElementById("swModalBackdrop");
  const modalImg = document.getElementById("swModalImg");
  const modalTitle = document.getElementById("swModalTitle");
  const modalMeta = document.getElementById("swModalMeta");
  const modalMatter = document.getElementById("swModalMatter");
  const modalCounter = document.getElementById("swModalCounter");

  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let activeIndex = 0, isHovering = false, targetX = 0, targetY = 0, currentX = 0, currentY = 0, rafId = null;

  const animateHover = () => {
    const dx = targetX - currentX, dy = targetY - currentY;
    currentX += dx * 0.14; currentY += dy * 0.14;
    const rotY = Math.max(-16, Math.min(16, dx * 0.35));
    const rotX = Math.max(-12, Math.min(12, -dy * 0.25));
    hoverCard.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${isHovering ? 1 : 0.86})`;
    hoverInner.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    rafId = isHovering || Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 ? requestAnimationFrame(animateHover) : null;
  };

  const posTarget = (cx, cy) => {
    targetX = Math.max(175, Math.min(window.innerWidth - 175, cx + 120));
    targetY = Math.max(145, Math.min(window.innerHeight - 145, cy - 20));
  };

  const showModal = (idx) => {
    activeIndex = (idx + rows.length) % rows.length;
    const r = rows[activeIndex];
    modalImg.src = r.dataset.img;
    modalImg.alt = r.dataset.title;
    modalTitle.textContent = r.dataset.title;
    modalMeta.textContent = r.dataset.meta;
    modalMatter.textContent = r.dataset.matter;
    modalCounter.textContent = `${activeIndex + 1} / ${rows.length}`;
    isHovering = false;
    hoverCard.classList.remove("is-visible");
    modal.classList.add("is-open");
    backdrop.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  rows.forEach((row, index) => {
    if (supportsHover) {
      row.addEventListener("mouseenter", (e) => {
        hoverImg.src = row.dataset.img;
        hoverImg.alt = row.dataset.title;
        hoverTitle.textContent = row.dataset.title;
        hoverMeta.textContent = row.dataset.meta;
        posTarget(e.clientX, e.clientY);
        if (!isHovering) { currentX = targetX; currentY = targetY; }
        isHovering = true;
        hoverCard.classList.add("is-visible");
        if (!rafId) rafId = requestAnimationFrame(animateHover);
      });
      row.addEventListener("mousemove", (e) => { posTarget(e.clientX, e.clientY); if (!rafId) rafId = requestAnimationFrame(animateHover); });
      row.addEventListener("mouseleave", () => { isHovering = false; hoverCard.classList.remove("is-visible"); });
    }
    row.addEventListener("click", () => showModal(index));
    row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showModal(index); } });
  });

  document.getElementById("swModalClose").addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.getElementById("swModalPrev").addEventListener("click", () => showModal(activeIndex - 1));
  document.getElementById("swModalNext").addEventListener("click", () => showModal(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showModal(activeIndex - 1);
    if (e.key === "ArrowRight") showModal(activeIndex + 1);
  });
}

/* ==========================================================================
   WEB3FORMS CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const submitBtn = document.getElementById("formSubmitBtn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email.includes("@") || message.length < 6) {
      status.classList.add("is-error");
      status.textContent = "Please enter your name, a valid email, and a short message.";
      return;
    }

    if (fd.get("access_key") === "YOUR_WEB3FORMS_ACCESS_KEY") {
      status.classList.add("is-error");
      status.textContent = "Add your free Web3Forms access key in index.html to enable live form delivery (or click Copy Email).";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Sending...";
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const json = await res.json();
      if (json.success) {
        status.classList.add("is-ok");
        status.textContent = "Message sent! Ravada Hemanth will get back to you soon.";
        form.reset();
      } else {
        throw new Error(json.message || "Submission failed");
      }
    } catch {
      status.classList.add("is-error");
      status.textContent = "Could not send right now. Please use the Copy Email button beside the form.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Send Message";
    }
  });
}

/* ==========================================================================
   CTRL+K COMMAND PALETTE
   ========================================================================== */
function initCommandPalette() {
  const modal = document.getElementById("cmdModal");
  const backdrop = document.getElementById("cmdBackdrop");
  const input = document.getElementById("cmdInput");
  const list = document.getElementById("cmdList");

  const actions = [
    { label: "Jump to About Me", tag: "Section", run: () => location.hash = "#about" },
    { label: "Jump to Education (9.41 CGPA)", tag: "Section", run: () => location.hash = "#education" },
    { label: "Jump to TCS Prime Achievement", tag: "Section", run: () => location.hash = "#achievements" },
    { label: "Jump to Technical Skills", tag: "Section", run: () => location.hash = "#skills" },
    { label: "Jump to Featured Projects", tag: "Section", run: () => location.hash = "#projects" },
    { label: "Jump to Social Work Outreach", tag: "Section", run: () => location.hash = "#social-work" },
    { label: "Open Case Study: AI Admission RAG", tag: "Project", run: () => openProjectCaseStudy("admission") },
    { label: "Open Case Study: Placement Portal", tag: "Project", run: () => openProjectCaseStudy("placement") },
    { label: "Open Case Study: Sales Forecasting System", tag: "Project", run: () => openProjectCaseStudy("sales") },
    { label: "Open Case Study: Insurance Fraud CNN", tag: "Project", run: () => openProjectCaseStudy("fraud") },
    { label: "Download Resume PDF", tag: "File", run: () => { const a = document.createElement("a"); a.href = "resume_hemanth.pdf"; a.download = "Ravada_Hemanth_Resume.pdf"; a.click(); } },
    { label: "Copy Email Address", tag: "Contact", run: () => navigator.clipboard?.writeText("2300032944cseelge@gmail.com") },
    { label: "Toggle Reduced Motion", tag: "Accessibility", run: () => document.body.classList.toggle("reduced-motion") }
  ];

  let filtered = [...actions], selected = 0;

  const render = () => {
    const q = input.value.trim().toLowerCase();
    filtered = q ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)) : [...actions];
    selected = 0;
    list.innerHTML = filtered.length
      ? filtered.map((a, i) => `<button type="button" class="cmd-item ${i === 0 ? "is-selected" : ""}" data-idx="${i}"><span>${a.label}</span><small>${a.tag}</small></button>`).join("")
      : `<div style="padding:16px;color:#94a3b8;font-size:.86rem;">No commands found.</div>`;

    list.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => { filtered[Number(btn.dataset.idx)].run(); closeCommandPalette(); });
    });
  };

  const open = () => {
    modal.classList.add("is-open");
    backdrop.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    input.value = "";
    render();
    setTimeout(() => input.focus(), 40);
  };

  document.getElementById("cmdOpenBtn").addEventListener("click", open);
  document.getElementById("cmdCloseBtn").addEventListener("click", closeCommandPalette);
  backdrop.addEventListener("click", closeCommandPalette);
  input.addEventListener("input", render);

  input.addEventListener("keydown", (e) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); selected = (selected + 1) % filtered.length; }
    else if (e.key === "ArrowUp") { e.preventDefault(); selected = (selected - 1 + filtered.length) % filtered.length; }
    else if (e.key === "Enter") { e.preventDefault(); filtered[selected].run(); closeCommandPalette(); return; }
    list.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("is-selected", i === selected));
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("is-open") ? closeCommandPalette() : open();
    }
  });
}

function closeCommandPalette() {
  const modal = document.getElementById("cmdModal");
  const backdrop = document.getElementById("cmdBackdrop");
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

/* ==========================================================================
   ASK MY PORTFOLIO RESUME ASSISTANT (MODULAR FOR FUTURE LANGCHAIN RAG API)
   ========================================================================== */
function initPortfolioAssistant() {
  const toggleBtn = document.getElementById("chatToggleBtn");
  const drawer = document.getElementById("chatDrawer");
  const closeBtn = document.getElementById("chatCloseBtn");
  const messages = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");

  const knowledgeBase = [
    { keys: ["rag", "admission", "langchain", "vector", "ai"], answer: "Ravada built the AI-Powered College Admission Enquiry System using React.js, Node.js, Express.js, MongoDB, LangChain, and RAG vector search to deliver context-aware answers from institutional documents." },
    { keys: ["tcs", "prime", "achievement", "award"], answer: "He was selected for the TCS Prime role (Tata Consultancy Services' high-performance engineering cadre) through competitive DSA, algorithms, and system interviews, alongside a 9.41 CGPA at KL University." },
    { keys: ["edunet", "intern", "experience", "work"], answer: "He worked as a Frontend Developer Intern at Edunet (Aug 2025 – Dec 2025), building 5+ responsive React.js web applications, integrating REST APIs, and optimizing reusable UI components." },
    { keys: ["education", "cgpa", "college", "university", "ssc", "intermediate"], answer: "B.Tech CSE at KL University, Vijayawada (9.41 CGPA), Intermediate MPC at Sri Chaitanya Junior College, Srikakulam (94.3%), and SSC (98%). Core coursework: DSA, OS, DBMS, and OOP." },
    { keys: ["cert", "aws", "azure", "mongo", "nvidia", "rpa", "github"], answer: "He holds 6 verified certifications: AWS Certified Cloud Practitioner, MongoDB Associate Developer, Microsoft Azure Administrator, NVIDIA Fundamentals of Deep Learning, RPA, and GitHub Foundations." },
    { keys: ["skill", "stack", "java", "python", "react", "spring", "docker"], answer: "Core stack: Java, Python, JavaScript, React.js, Node.js, Express.js, Spring Boot, MongoDB, MySQL, PyTorch, LangChain, RAG, Docker, Kubernetes, Jenkins, AWS, and Microsoft Azure." },
    { keys: ["project", "placement", "sales", "forecasting", "fraud", "cnn"], answer: "Featured projects include: (1) Automated Placement Preparation Portal (MERN), (2) AI College Admission Enquiry System (LangChain RAG), (3) Vehicle Insurance Fraud Detection (MERN + Flask CNN), and (4) Sales Forecasting System (Python ML)." },
    { keys: ["contact", "email", "phone", "hire", "available", "social"], answer: "Ravada is open to internships and full-time engineering roles. Reach him at 2300032944cseelge@gmail.com or +91 9014189399, or use the contact form at the bottom of the page." }
  ];

  // Swap this function body with fetch('/api/rag-chat') when deploying a live LangChain backend
  const replyToQuery = (q) => {
    const low = q.toLowerCase();
    let best = null, bestScore = 0;
    for (const item of knowledgeBase) {
      const score = item.keys.reduce((acc, k) => acc + (low.includes(k) ? 1 : 0), 0);
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return best
      ? best.answer
      : "I can help with Ravada Hemanth's TCS Prime selection, 9.41 CGPA education, MERN/Spring Boot/AI skills, RAG & CNN projects, Edunet internship, or 6 certifications. Try asking about any of those!";
  };

  const addMessage = (text, sender) => {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${sender}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const ask = (q) => {
    if (!q.trim()) return;
    addMessage(q, "user");
    setTimeout(() => addMessage(replyToQuery(q), "bot"), 220);
  };

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => input.focus(), 60);
  };

  toggleBtn.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
  closeBtn.addEventListener("click", () => setOpen(false));
  document.querySelectorAll("#chatChips button").forEach((b) => b.addEventListener("click", () => ask(b.dataset.q)));
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });
}

/* ==========================================================================
   CUSTOM MAGNETIC CURSOR
   ========================================================================== */
function initCustomCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.opacity = ring.style.opacity = "1";
    dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
  });

  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  })();

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .cert-flip-card, .skill-pill, .sw-row, canvas")) document.body.classList.add("cursor-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .cert-flip-card, .skill-pill, .sw-row, canvas")) document.body.classList.remove("cursor-hover");
  });
}

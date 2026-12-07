(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Official Lucide icon paths (ISC license)
  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg>',
    briefcase: '<svg class="highlight-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></svg>',
    sparkles: '<svg class="highlight-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" /></svg>',
    compass: '<svg class="highlight-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" /></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 21h8" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19h8" /><path d="m4 17 6-6-6-6" /></svg>',
    columns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" /></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" /><path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" /><path d="m15 5 1.425-1.425" /><path d="m17 8 1.53-1.53" /><path d="M9.713 12.185 7 18" /></svg>'
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);

  // Profile & Hero
  const p = data.profile;
  document.title = p.name;
  $("sidebar-brand").textContent = p.name;
  $("mobile-brand").textContent = p.shortName || p.name;
  $("hero-name").textContent = p.name;
  $("availability-text").textContent = p.availability;
  $("email-label").textContent = p.email;
  const hintEl = $("social-hint");
  if (p.socialHint) hintEl.textContent = p.socialHint;
  else hintEl.remove();
  $("footer-copy").textContent = p.name;

  if (p.portraitSrc) {
    $("portrait-slot").innerHTML = `<img src="${esc(p.portraitSrc)}" alt="${esc(p.portraitAlt)}" />`;
  }

  const pillHtml = (pill) => `<span class="bio-pill">${ICONS[pill.icon] || ""}${esc(pill.text)}</span>`;
  $("hero-bio-work").innerHTML = `${esc(p.bioLead)} ${pillHtml(p.bioPills[0])} ${esc(p.bioMiddle)} ${pillHtml(p.bioPills[1])} &amp; ${pillHtml(p.bioPills[2])} ${esc(p.bioEnd)}`;
  $("hero-bio-personal").innerHTML = `${esc(p.bioPersonalIntro)} <a class="bio-pill bio-pill-personal" href="#personal">${esc(p.bioPersonalLink)} &rarr;</a> ${esc(p.bioPersonalTail)}`;

  $("social-row").innerHTML = data.socials
    .map((s) => `<a class="social-link" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} <span aria-hidden="true">&#8599;</span></a>`)
    .join("");

  // Highlights & Metrics
  $("highlights-row").innerHTML = data.highlights
    .map((h) => {
      const inner = `${ICONS[h.icon] || ""}<div><div class="highlight-title">${esc(h.title)}</div><div class="highlight-sub">${esc(h.subtitle)}</div></div>`;
      return `<div class="band-cell">${h.href ? `<a class="highlight-link" href="${esc(h.href)}">${inner}</a>` : `<div class="highlight-item">${inner}</div>`}</div>`;
    })
    .join("");

  $("metrics-row").innerHTML = data.metrics
    .map((m) => `<div class="band-cell"><a class="metric-link" href="${esc(m.href)}"><div class="metric-val">${esc(m.value)}<span class="metric-arrow" aria-hidden="true">&#8599;</span></div><div class="metric-label">${esc(m.label)}</div></a></div>`)
    .join("");

  // Projects
  $("projects-list").innerHTML = data.projects
    .map((proj) => `
      <article class="project-row${proj.previewSrc ? " has-preview" : ""}">
        ${proj.previewSrc ? `
          <a class="project-preview" href="${esc(proj.liveUrl || proj.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(proj.title)}">
            <img src="${esc(proj.previewSrc)}" alt="${esc(proj.title)} preview" loading="lazy" />
            <span class="project-preview-badge" aria-hidden="true">${proj.liveUrl ? "live" : "repo"} &#8599;</span>
          </a>` : ""}
        <div class="project-body">
          <div class="project-top">
            <h3 class="project-title">${esc(proj.title)}</h3>
            <span class="project-meta">${esc(proj.role)} · ${esc(proj.year)}</span>
          </div>
          <p class="project-summary">${esc(proj.summary)}</p>
          <div class="project-foot">
            <div class="tag-row">${proj.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <div class="project-links">
              ${proj.liveUrl ? `<a href="${esc(proj.liveUrl)}" target="_blank" rel="noopener noreferrer">live &#8599;</a>` : ""}
              ${proj.repoUrl ? `<a href="${esc(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">source &#8599;</a>` : ""}
            </div>
          </div>
        </div>
      </article>`)
    .join("");

  // Experience
  $("experience-list").innerHTML = data.experience
    .map((e) => `
      <article class="exp-row">
        <div class="exp-period">${esc(e.period)}</div>
        <div>
          <h3 class="exp-role">${esc(e.role)} <span class="exp-company">at ${esc(e.company)}</span></h3>
          <p class="exp-summary">${esc(e.summary)}</p>
        </div>
      </article>`)
    .join("");

  // Stack
  $("stack-list").innerHTML = data.stack
    .map((s) => `<div class="stack-row"><div class="stack-group">${esc(s.group)}</div><div class="tag-row">${s.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div></div>`)
    .join("");

  // Recommendations (Facebook / Messenger quotes + optional screenshot proof)
  const proofDialog = $("proof-dialog");
  const proofBody = $("proof-body");
  const proofCaption = $("proof-caption");

  $("recommendations-list").innerHTML = (data.recommendations || [])
    .map((rec, idx) => `
      <article class="rec-row">
        <blockquote class="rec-quote">"${esc(rec.quote)}"</blockquote>
        <div class="rec-foot">
          <div>
            <span class="rec-author">${esc(rec.name)}</span>
            <span class="rec-role">${esc(rec.context)}</span>
          </div>
          ${rec.proofSrc ? `<button class="rec-proof-btn" type="button" data-proof="${idx}">View proof</button>` : rec.proofUrl ? `<a class="rec-proof-btn" href="${esc(rec.proofUrl)}" target="_blank" rel="noopener noreferrer">Facebook &#8599;</a>` : ""}
        </div>
      </article>`)
    .join("");

  $("recommendations-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-proof]");
    if (!btn) return;
    const rec = data.recommendations[Number(btn.dataset.proof)];
    if (!rec || !rec.proofSrc) return;
    proofBody.innerHTML = `<img class="proof-img" src="${esc(rec.proofSrc)}" alt="Facebook recommendation from ${esc(rec.name)}" />`;
    proofCaption.textContent = `${rec.name} · ${rec.context}`;
    proofDialog.showModal();
  });

  $("close-proof").addEventListener("click", () => proofDialog.close());
  proofDialog.addEventListener("click", (e) => {
    if (e.target === proofDialog) proofDialog.close();
  });

  // Personal: Hobbies + Filter
  const categories = ["All", ...new Set(data.hobbies.map((h) => h.category))];
  let activeCategory = "All";

  const renderHobbies = () => {
    $("hobby-filters").innerHTML = categories
      .map((cat) => `<button class="filter-btn" type="button" data-cat="${esc(cat)}" aria-pressed="${cat === activeCategory}">${esc(cat)}</button>`)
      .join("");

    const visible = activeCategory === "All" ? data.hobbies : data.hobbies.filter((h) => h.category === activeCategory);
    $("hobby-grid").innerHTML = visible
      .map((h) => `
        <article class="hobby-row">
          <div class="hobby-head">
            <div class="hobby-title-line">${ICONS[h.icon] || ""}<h3>${esc(h.title)}</h3></div>
            <span class="hobby-cadence">${esc(h.cadence)}</span>
          </div>
          <div class="hobby-body">
            <p>${esc(h.note)}</p>
            <span class="hobby-cat">${esc(h.category)}</span>
          </div>
        </article>`)
      .join("");
  };

  $("hobby-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderHobbies();
  });
  renderHobbies();

  // Life Shelves (Books, Music, Anime) & Quick Facts
  $("shelf-grid").innerHTML = (data.shelves || [])
    .map((shelf) => `
      <div class="shelf-block">
        <div class="shelf-head">
          <h4>${esc(shelf.title)}</h4>
          <p>${esc(shelf.subtitle)}</p>
        </div>
        <div class="shelf-items shelf-items--${esc(shelf.ratio || "book")}">
          ${shelf.items.map((item) => `
            <figure class="cover-tile">
              <div class="cover-frame">
                ${item.coverSrc ? `<img src="${esc(item.coverSrc)}" alt="${esc(item.title)}" loading="lazy" />` : ""}
              </div>
              <figcaption>
                <div class="cover-title">${esc(item.title)}</div>
                <div class="cover-sub">${esc(item.sub)}</div>
              </figcaption>
            </figure>`).join("")}
        </div>
      </div>`)
    .join("");

  $("life-list").innerHTML = data.lifeThings
    .map((item) => `<div class="life-row"><div class="life-label">${esc(item.label)}</div><div class="life-val">${esc(item.value)}</div></div>`)
    .join("");

  $("now-list").innerHTML = data.now
    .map((item) => `<div class="life-row"><div class="life-label">${esc(item.key)}</div><div class="life-val">${esc(item.value)}</div></div>`)
    .join("");

  // Close mobile drawer when selecting a section link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => closeDrawer());
  });

  // Copy email
  $("copy-email").addEventListener("click", async () => {
    const lbl = $("email-label");
    try {
      await navigator.clipboard.writeText(p.email);
      lbl.textContent = "Copied email";
      setTimeout(() => { lbl.textContent = p.email; }, 1600);
    } catch {
      window.location.href = `mailto:${p.email}`;
    }
  });

  // Live Manila clock in sidebar colophon
  const timeEl = $("local-time");
  if (timeEl) {
    const updateTime = () => {
      try {
        timeEl.textContent = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit"
        }).format(new Date());
      } catch {
        timeEl.textContent = "UTC+8";
      }
    };
    updateTime();
    setInterval(updateTime, 30000);
  }

  // Mobile drawer
  const menuBtn = $("menu-toggle");
  const closeDrawer = () => {
    document.body.classList.remove("drawer-open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  menuBtn.addEventListener("click", () => {
    const open = document.body.classList.toggle("drawer-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $("drawer-backdrop").addEventListener("click", closeDrawer);

  // Scroll spy for sidebar nav
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        navLinks.forEach((a) => {
          const match = a.getAttribute("href") === `#${hit.target.id}`;
          if (match) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  // Quick Jump Dialog (Cmd/Ctrl + K)
  const dialog = $("quick-jump");
  const cmdInput = $("cmd-input");
  const cmdList = $("cmd-list");

  const COMMANDS = [
    { label: "Overview", tag: "Work", run: () => { location.hash = "#overview"; } },
    { label: "Selected Projects", tag: "Work", run: () => { location.hash = "#projects"; } },
    { label: "Experience", tag: "Work", run: () => { location.hash = "#experience"; } },
    { label: "Stack", tag: "Work", run: () => { location.hash = "#stack"; } },
    { label: "Recommendations", tag: "Work", run: () => { location.hash = "#recommendations"; } },
    { label: "Hobbies", tag: "Personal", run: () => { location.hash = "#hobbies"; } },
    { label: "Life & Things", tag: "Personal", run: () => { location.hash = "#life"; } },
    { label: "Currently", tag: "Personal", run: () => { location.hash = "#now"; } },
    { label: "Copy Email Address", tag: "Action", run: () => $("copy-email").click() }
  ];

  const renderCommands = (q = "") => {
    const query = q.trim().toLowerCase();
    const matches = COMMANDS.filter((c) => !query || c.label.toLowerCase().includes(query) || c.tag.toLowerCase().includes(query));
    if (!matches.length) {
      cmdList.innerHTML = '<li class="cmd-empty">No matching section.</li>';
      return;
    }
    cmdList.innerHTML = matches
      .map((c, idx) => `<li class="cmd-item"><button type="button" data-cmd="${idx}"><span>${esc(c.label)}</span><span class="cmd-tag">${esc(c.tag)}</span></button></li>`)
      .join("");
    cmdList.querySelectorAll("[data-cmd]").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        dialog.close();
        matches[idx].run();
      });
    });
  };

  const openCmd = () => {
    cmdInput.value = "";
    renderCommands();
    dialog.showModal();
    cmdInput.focus();
  };

  $("open-cmd").addEventListener("click", openCmd);
  $("close-cmd").addEventListener("click", () => dialog.close());
  cmdInput.addEventListener("input", () => renderCommands(cmdInput.value));

  // Light-dismiss fallback for browsers without closedby="any"
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("drawer-open")) {
      closeDrawer();
      menuBtn.focus();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openCmd();
    }
  });
})();

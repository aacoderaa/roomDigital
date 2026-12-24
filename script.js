(() => {
  const C = window.PORTFOLIO || {};
  const NS = "http://www.w3.org/2000/svg";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isExternal = (href) => href && href !== "#" && !href.startsWith("mailto:") && !href.startsWith("tel:");
  const linkAttrs = (href) => `href="${esc(href || "#")}"${isExternal(href) ? ' target="_blank" rel="noopener"' : ""}`;

  /* ---------- Scale the desk to fit the window ---------- */
  const stage = $("#stage");
  function fit() {
    const portrait = innerHeight > innerWidth * 1.15;
    document.body.classList.toggle("portrait", portrait);
    const W = portrait ? 1000 : 1600;
    const H = portrait ? 1600 : 1000;
    // desk top overhangs the stage by 34px on each side
    const s = Math.min(innerWidth / (W + 68), innerHeight / (H + 68)) * 0.9;
    stage.style.setProperty("--s", s.toFixed(4));
  }
  addEventListener("resize", fit);
  fit();

  /* ---------- Colored pencil title (hand-lettered) ---------- */
  // Each letter gets its own pencil color, a slightly different size, tilt,
  // baseline and pressure. It is drawn twice, slightly offset, like a word
  // gone over a second time.
  const COLORS = ["#d8343f", "#ec7a2c", "#d99d10", "#3a9a56", "#2a74c4", "#6f47b5", "#d64f8c"];
  const TILT = [-3, 2, -1, 3, -2, 1, -4, 2, 0, -2, 3];
  const LIFT = [0, -2, 1, -1, 2, 0, -2, 1, -1, 2, 0];
  const SIZE = [1.04, 0.97, 1.0, 0.95, 1.02, 0.98, 1.05, 0.96, 1.01, 0.99];
  const PRESS = [0.95, 0.82, 0.9, 0.78, 0.92, 0.85, 0.96, 0.8, 0.88];
  function handWrite(group, word, x, y, size, maxWidth, offset) {
    group.textContent = "";
    const inner = document.createElementNS(NS, "g");
    group.appendChild(inner);
    [[0, 0, 1], [0.9, 0.6, 0.45]].forEach(([ox, oy, alpha], pass) => {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", x + ox);
      t.setAttribute("y", y + oy);
      t.setAttribute("class", "hand-title");
      let prev = 0;
      [...word].forEach((ch, i) => {
        const k = i + offset;
        const span = document.createElementNS(NS, "tspan");
        const color = COLORS[k % COLORS.length];
        const lift = LIFT[(k + pass) % LIFT.length];
        span.textContent = ch;
        span.setAttribute("fill", color);
        span.setAttribute("fill-opacity", (PRESS[k % PRESS.length] * alpha).toFixed(2));
        if (pass === 0) { span.setAttribute("stroke", color); span.setAttribute("stroke-width", "0.9"); span.setAttribute("stroke-opacity", "0.6"); }
        span.setAttribute("font-size", (size * SIZE[k % SIZE.length]).toFixed(1));
        span.setAttribute("rotate", TILT[(k + pass * 2) % TILT.length]);
        span.setAttribute("dy", lift - prev);
        prev = lift;
        t.appendChild(span);
      });
      inner.appendChild(t);
    });
    // shrink to fit the paper if a long name would run off the edge
    const fitWidth = () => {
      inner.removeAttribute("transform");
      const w = inner.getBBox().width;
      if (w > maxWidth) {
        const k = maxWidth / w;
        inner.setAttribute("transform", `translate(${x} ${y}) scale(${k.toFixed(3)}) translate(${-x} ${-y})`);
      }
    };
    fitWidth();
    if (document.fonts) document.fonts.ready.then(fitWidth);
  }
  handWrite($("#titleName"), `${C.name || "Sanyuri"}’s`, 82, 194, 90, 300, 0);
  handWrite($("#titleWord"), "Portfolio", 80, 294, 110, 300, 3);

  let hatch = "";
  for (let x = 84; x <= 352; x += 8) {
    const j = (x * 7) % 5;
    hatch += `M${x} ${300 - j} L${x + 20} ${244 + j} `;
  }
  $("#hatch").setAttribute("d", hatch);

  /* ---------- Laptop keyboard ---------- */
  const rows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
    [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
    [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
    [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3],
    [1, 1, 1, 1.2, 5.4, 1.2, 1, 1, 1],
  ];
  const kb = $("#keyboard");
  rows.forEach((r) => {
    const row = document.createElement("div");
    row.className = "krow";
    r.forEach((g) => {
      const k = document.createElement("i");
      k.style.flexGrow = g;
      row.appendChild(k);
    });
    kb.appendChild(row);
  });

  /* ---------- Notepad spiral + skill preview ---------- */
  const coils = $("#coils");
  for (let i = 0; i < 13; i++) coils.appendChild(Object.assign(document.createElement("span"), { className: "coil" }));
  const allSkills = (C.skills || []).flatMap((g) => g.items);
  $("#padList").innerHTML = allSkills.slice(0, 3).map((s) => `<li>${esc(s)}</li>`).join("");

  /* ---------- Book cover ---------- */
  if (C.reading) {
    $("#coverTitle").textContent = C.reading.title;
    $("#coverAuthor").textContent = C.reading.author;
  }

  /* ---------- Phone lock screen clock ---------- */
  function tick() {
    const d = new Date();
    $("#lockTime").textContent = `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")}`;
    $("#lockDate").textContent = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  }
  tick();
  setInterval(tick, 20000);

  /* ---------- Top photo ---------- */
  const firstPhoto = (C.photos || [])[0];
  if (firstPhoto && firstPhoto.src) $("#mePic").style.background = `center / cover url("${encodeURI(firstPhoto.src)}")`;

  /* ---------- Pop-up content ---------- */
  const panels = {
    projects: {
      kicker: "on the computer",
      title: "my projects",
      render: () => `<ul class="proj-list">${(C.projects || []).map((p) => `
        <li class="proj">
          <div class="proj-main">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            ${p.tags && p.tags.length ? `<div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : ""}
          </div>
          <a class="proj-link" ${linkAttrs(p.link)}>View &rarr;</a>
        </li>`).join("")}</ul>`,
    },
    about: {
      kicker: "a little bio",
      title: "about me",
      render: () => {
        const a = C.about || {};
        return `${(a.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
          ${a.facts && a.facts.length ? `<dl class="facts">${a.facts.map((f) => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`).join("")}</dl>` : ""}`;
      },
    },
    skills: {
      kicker: "from the notepad",
      title: "skills",
      render: () => (C.skills || []).map((g) => `
        <h4>${esc(g.group)}</h4>
        <div class="chips">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>`).join(""),
    },
    reading: {
      kicker: "on my nightstand",
      title: "currently reading",
      render: () => {
        const r = C.reading || {};
        const pct = r.totalPages ? Math.round((r.currentPage / r.totalPages) * 100) : 0;
        return `<div class="read">
            <div class="read-cover" style="--c:${esc(r.coverColor || "#22395c")}">${esc(r.title)}</div>
            <div class="read-info">
              <h3>${esc(r.title)}</h3>
              <p class="muted">by ${esc(r.author)}</p>
              ${r.totalPages ? `<div class="progress"><span style="width:${pct}%"></span></div>
              <p class="small muted">page ${esc(r.currentPage)} of ${esc(r.totalPages)} &middot; ${pct}%</p>` : ""}
              <p>${esc(r.note)}</p>
            </div>
          </div>
          ${r.upNext && r.upNext.length ? `<h4>Up next</h4><ul class="plain">${r.upNext.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}`;
      },
    },
    contact: {
      kicker: "say hi",
      title: "contact",
      render: () => `<div class="plain">${(C.contact || []).map((c) => `
        <a class="contact-row" ${linkAttrs(c.href)}>
          <span class="label">${esc(c.label)}</span>
          <span class="value">${esc(c.value)}</span>
        </a>`).join("")}</div>`,
    },
    photos: {
      kicker: "from the photo stack",
      title: "me!",
      render: () => `<div class="snaps">${(C.photos || []).map((p) => `
        <figure class="snap">
          ${p.src
            ? `<div class="snap-img" role="img" aria-label="${esc(p.caption)}" style="background-image:url('${esc(encodeURI(p.src))}')"></div>`
            : `<div class="snap-img empty">add a photo in content.js</div>`}
          <figcaption>${esc(p.caption)}</figcaption>
        </figure>`).join("")}</div>`,
    },
  };

  /* ---------- Pop-up behavior ---------- */
  const dlg = $("#panel");
  function openPanel(key) {
    const p = panels[key];
    if (!p) return;
    $("#panelKicker").textContent = p.kicker;
    $("#panelTitle").textContent = p.title;
    $("#panelBody").innerHTML = p.render();
    $("#panelBody").scrollTop = 0;
    dlg.showModal();
  }
  document.querySelectorAll("[data-panel]").forEach((b) => b.addEventListener("click", () => openPanel(b.dataset.panel)));
  $("#panelClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  // Placeholder "#" links do nothing for now
  $("#panelBody").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a && a.getAttribute("href") === "#") e.preventDefault();
  });
})();

/* Homepage: loads data/content.json (editable from /edit.html) and fills
   in the page. The HTML already contains the default content, so the page
   works even if this fetch fails. */

(() => {
  "use strict";

  const REPO = "ShouryaWired/ShouryaWired.github.io";

  const b64decode = (b64) =>
    decodeURIComponent(escape(atob(b64.replace(/\n/g, ""))));

  const external = (url) => /^https?:\/\//.test(url || "");

  function render(c) {
    if (c.name) {
      document.getElementById("site-name").textContent = c.name;
      document.title = `${c.name} | ${c.role || "Software developer"}`;
    }
    if (c.role) document.getElementById("site-role").textContent = c.role;
    if (c.intro) document.getElementById("site-intro").textContent = c.intro;

    if (c.email) {
      const a = document.getElementById("email-link");
      a.textContent = c.email;
      a.href = "mailto:" + c.email;
    }
    if (c.github) {
      const a = document.getElementById("github-link");
      a.textContent = c.github.replace(/^https?:\/\//, "").replace(/\/+$/, "");
      a.href = c.github;
      document.getElementById("github-nav").href = c.github;
    }

    const list = document.getElementById("project-list");
    if (Array.isArray(c.projects) && c.projects.filter((p) => p && p.title).length) {
      list.textContent = "";
      for (const p of c.projects) {
        if (!p || !p.title) continue;
        const art = document.createElement("article");
        art.className = "project";

        const h = document.createElement("h3");
        const a = document.createElement("a");
        a.textContent = p.title;
        if (p.url) {
          a.href = p.url;
          if (external(p.url)) { a.target = "_blank"; a.rel = "noopener"; }
        }
        h.appendChild(a);
        art.appendChild(h);

        if (p.description) {
          const d = document.createElement("p");
          d.textContent = p.description;
          art.appendChild(d);
        }
        if (p.url) {
          const m = document.createElement("a");
          m.className = "more";
          m.textContent = "View project ↗";
          m.href = p.url;
          if (external(p.url)) { m.target = "_blank"; m.rel = "noopener"; }
          art.appendChild(m);
        }
        list.appendChild(art);
      }
    }
  }

  (async () => {
    try {
      let c = null;
      // 1) GitHub contents API — fresh, bypasses CDN cache
      try {
        const r = await fetch(
          `https://api.github.com/repos/${REPO}/contents/data/content.json?v=${Date.now()}`,
          { cache: "no-store" }
        );
        if (r.ok) {
          const j = await r.json();
          c = JSON.parse(b64decode(j.content));
        }
      } catch (e) { /* fall through */ }
      // 2) raw CDN fallback
      if (!c) {
        const r = await fetch(
          `https://raw.githubusercontent.com/${REPO}/main/data/content.json?v=${Date.now()}`
        );
        if (r.ok) c = await r.json();
      }
      if (c) render(c);
    } catch (e) {
      /* keep the static content already in the HTML */
    }
  })();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

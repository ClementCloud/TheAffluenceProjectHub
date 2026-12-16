// Shared behavior for every TAP Talk info page in talks/.
// Views: <section class="view" data-view="anchor" data-title="..."> is a section; "anchor-before" is a page inside it.
{
  const STAGES = JSON.parse(document.getElementById("stages").textContent);
  const LABEL = { anchor: "Wealth Anchor", next: "Next Step", most: "Most Important Thing" };
  for (const el of document.querySelectorAll("[data-stages]")) {
    const k = el.dataset.stages;
    el.className = "stages";
    el.innerHTML = `<h3>${LABEL[k]} at Each Wealth Stage</h3><p>TAP stages are by net worth: what you own minus what you owe.</p>` +
      STAGES.map(s => `<div class="st" style="--sc:${s.c}"><b>${s.n}<small>${s.r}</small></b><p>${s[k]}</p></div>`).join("");
  }

  const views = [...document.querySelectorAll(".view")];
  const byName = Object.fromEntries(views.map(v => [v.dataset.view, v]));
  const parentOf = n => n === "home" ? null : n.includes("-") ? n.split("-")[0] : "home";
  const title = n => byName[n].dataset.title;
  const talkTitle = document.title;

  // Self-check for whoever adds the next talk: every tile and every page must have a home.
  for (const a of document.querySelectorAll('main a[href^="#"]')) console.assert(byName[a.hash.slice(1)], "No view for " + a.hash);
  for (const v of views) console.assert(!parentOf(v.dataset.view) || byName[parentOf(v.dataset.view)], "No parent section for " + v.dataset.view);

  const crumbs = document.getElementById("crumbs"), pager = document.getElementById("pager");
  function show(focus) {
    const name = byName[location.hash.slice(1)] ? location.hash.slice(1) : "home";
    for (const v of views) v.hidden = v.dataset.view !== name;

    const chain = [];
    for (let n = name; n; n = parentOf(n)) chain.unshift(n);
    crumbs.innerHTML = '<li><a href="../tap-talks.html#info">TAP Talks</a></li>' + chain.map((n, i) =>
      i === chain.length - 1 ? `<li aria-current="page">${title(n)}</li>` : `<li><a href="#${n}">${title(n)}</a></li>`).join("");

    const p = parentOf(name);
    const sibs = p ? views.filter(v => parentOf(v.dataset.view) === p).map(v => v.dataset.view) : [];
    const nxt = p && p !== "home" ? sibs[sibs.indexOf(name) + 1] : null;
    pager.innerHTML = !p ? "" :
      `<a href="#${p}">&larr; ${p === "home" ? "All sections" : title(p)}</a>` + (nxt ? `<a class="go" href="#${nxt}">Next: ${title(nxt)} &rarr;</a>` : "");

    document.title = (name === "home" ? "" : title(name) + " | ") + talkTitle;
    if (focus) { window.scrollTo(0, 0); byName[name].querySelector("h1, h2").focus({ preventScroll: true }); }
  }
  addEventListener("hashchange", () => show(true));
  show(false);
}

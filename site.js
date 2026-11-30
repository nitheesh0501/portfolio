const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shot = (img,t) => img ? `<div class="shot"><img src="${esc(img)}" alt="${esc(t)} preview" loading="lazy" width="640" height="360"></div>` : "";
const corners = '<span class="corner tl"></span><span class="corner br"></span>';
const pill = s => ({live:'<span class="pill pill-live">● LIVE</span>',desktop:'<span class="pill pill-shipped">DESKTOP</span>',shipped:'<span class="pill pill-shipped">SHIPPED</span>'}[s]||"");

if ($("exp")) $("exp").innerHTML = DATA.experience.map(e => `<div class="exp-item${e.current?" current":""}">
  <div class="exp-top"><span class="exp-title">${esc(e.role)}${e.current?' <span class="pill pill-live" style="margin-left:8px">● CURRENTLY WORKING</span>':""}</span><span class="exp-meta">${esc(e.when)}</span></div>
  <div class="exp-meta">${esc(e.org)} · ${esc(e.type)}</div>
  <p class="exp-desc">${esc(e.text)}</p></div>`).join("");

if ($("proj")) $("proj").innerHTML = DATA.projects.map(p => `<article class="card${p.featured?" featured":""}">${corners}${shot(p.img,p.title)}
  <div class="card-top"><h3>${esc(p.title)}</h3><span style="display:flex;flex-wrap:wrap;gap:6px">${p.award?`<span class="pill pill-award">★ ${esc(p.award)}</span>`:""}${pill(p.status)}</span></div>
  <p class="desc">${esc(p.text)}</p>
  <div class="tags">${p.tech.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
  ${(p.demo||p.repo)?`<div class="card-links">${p.demo?`<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>`:""}${p.repo?`<a href="${esc(p.repo)}" target="_blank" rel="noopener">Source</a>`:""}</div>`:`<p class="muted-note">${esc(p.note||"")}</p>`}
  </article>`).join("");

if ($("ach")) $("ach").innerHTML = DATA.achievements.map(a => `<article class="card">${corners}${shot(a.img,a.title)}
  <div class="card-top"><h3>${esc(a.title)}</h3></div><div class="exp-meta" style="margin-top:6px">${esc(a.sub)}</div><p class="desc" style="margin-bottom:0">${esc(a.text)}</p></article>`).join("");

if ($("certGroups")) {
  const groups = [...new Set(CERTS.map(c => c.group))];
  $("certGroups").innerHTML = groups.map(g => `<div class="cgroup"><h2>${esc(g)}</h2><div class="cgrid">${CERTS.filter(c => c.group === g).map(c => `<article class="card">${corners}${c.img?`<div class="cthumb"><img src="${esc(c.img)}" alt="${esc(c.title)} certificate" loading="lazy"></div>`:""}<div class="ctitle">${esc(c.title)}</div><div class="cmeta">${esc(c.org)}</div>${c.url?`<div class="card-links" style="margin-top:12px"><a href="${esc(c.url)}" target="_blank" rel="noopener">Verify</a></div>`:""}</article>`).join("")}</div></div>`).join("");
}

if ($("sk")) $("sk").innerHTML = Object.entries(DATA.skills).map(([k,v]) => `<div class="spec-row"><div class="spec-key">${esc(k)}</div><div class="spec-val">${v.map(esc).join(", ")}</div></div>`).join("");

if ($("year")) $("year").textContent = new Date().getFullYear();

const navToggle = $("navToggle"), navLinks = $("navLinks");
if (navToggle) {
  navToggle.addEventListener("click", () => { const open = navLinks.classList.toggle("open"); navToggle.setAttribute("aria-expanded", open); });
}

const copyBtn = $("copyEmailBtn"), copyNote = $("copyNote");
if (copyBtn) copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("nitheeshcareers@gmail.com"); copyNote.classList.add("show"); setTimeout(() => copyNote.classList.remove("show"), 2200); }
  catch (e) { window.location.href = "mailto:nitheeshcareers@gmail.com"; }
});

const items = document.querySelectorAll(".card, .exp-item");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  items.forEach(c => io.observe(c));
} else { items.forEach(c => c.classList.add("in")); }

if ($("stProj")) { $("stProj").textContent = DATA.projects.length; $("stAch").textContent = DATA.achievements.length; $("stCert").textContent = CERTS.length; }

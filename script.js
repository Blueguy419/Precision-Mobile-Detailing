{
  const S = window.SITE;
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);
  const https = u => /^https:\/\//i.test(u || "") ? u : "";

  /* ---------- phone ---------- */
  const digits = S.phone.replace(/\D/g, "").slice(-10);
  const pretty = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  const tel = `+1${digits}`;
  $$("[data-phone]").forEach(e => e.textContent = pretty);
  $$("[data-call]").forEach(e => { e.href = `tel:${tel}`; e.setAttribute("aria-label", `Call ${pretty}`); });
  $$("[data-ig]").forEach(e => e.href = `https://www.instagram.com/${S.instagram}/`);

  /* ---------- texting ---------- */
  // "?&body=" is read correctly by both iPhone and Android messaging apps.
  const sms = m => `sms:${tel}?&body=${encodeURIComponent(m)}`;
  const isPhone = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const blank = {
    quote: "Hi Precision Mobile Detailing, I'd like a quote.\n\nVehicle (year, make, model): \nZIP code: \nService: \nNotes: \n\nI can attach photos here.",
    fleet: "Hi Precision Mobile Detailing, I'd like to ask about recurring work.\n\nBusiness: \nCity or ZIP code: \nNumber of vehicles: \nHow often: \nContact name: "
  };
  let message = blank.quote;
  const sheet = $("#send");
  const showSheet = m => {
    message = m; $("#msg").textContent = m; $("#open").href = sms(m);
    $(".said", sheet).textContent = ""; sheet.showModal();
  };
  $$("[data-text]").forEach(a => {
    const m = blank[a.dataset.text];
    if (isPhone) a.href = sms(m);
    else if (a.dataset.text === "fleet") a.addEventListener("click", e => { e.preventDefault(); showSheet(m); });
    // On a computer, the quote buttons keep their link to the form.
  });

  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const t = el("textarea", "", { value: text, readOnly: true });
    t.style.cssText = "position:fixed;top:0;opacity:0";
    ($("dialog[open]") || document.body).append(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {}
    t.remove(); return ok;
  };
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const ok = await copy(message);
    b.closest("dialog,#after").querySelector(".said").textContent =
      ok ? `Copied. Paste it in a text to ${pretty}.` : `Couldn’t copy. Text your vehicle, ZIP code and service to ${pretty}.`;
  }));

  /* ---------- services ---------- */
  const select = $("#service");
  S.services.forEach(s => {
    const li = document.createElement("li");
    const mid = document.createElement("div");
    mid.append(el("p", s.about));
    if (s.includes.length) { const u = document.createElement("ul"); s.includes.forEach(i => u.append(el("li", i))); mid.append(u); }
    const ask = el("div", "", { className: "ask" });
    if (s.price) ask.append(el("p", s.price, { className: "price" }));
    const a = el("a", "Request a quote", { href: "#quote" });
    a.setAttribute("aria-label", `Request a quote for ${s.name}`);
    a.addEventListener("click", () => select.value = s.name);
    ask.append(a);
    li.append(el("h3", s.name), mid, ask);
    $("#serviceList").append(li);
    select.append(el("option", s.name, { value: s.name }));
  });
  select.append(el("option", "Not sure yet", { value: "Not sure yet" }));
  select.value = "Not sure yet";

  /* ---------- quote form ---------- */
  const form = $("#form");
  const rules = {
    year: v => /^(19|20)\d\d$/.test(v) && +v <= new Date().getFullYear() + 2 ? "" : "Enter a 4-digit year, like 2021.",
    zip: v => /^\d{5}$/.test(v) ? "" : "Enter a 5-digit ZIP code.",
    car: v => v ? "" : "Enter the make and model, like Toyota Camry."
  };
  const check = n => {
    const f = form.elements[n], bad = rules[n](f.value.trim());
    $(`#e-${n}`).textContent = bad;
    bad ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    return !bad;
  };
  Object.keys(rules).forEach(n => form.elements[n].addEventListener("input", e => e.target.hasAttribute("aria-invalid") && check(n)));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = ["year", "zip", "car"].filter(n => !check(n));
    if (bad.length) return form.elements[bad[0]].focus();
    const v = n => form.elements[n].value.trim();
    message = `Hi Precision Mobile Detailing, I'd like a quote.\n\nVehicle: ${v("year")} ${v("car")}\nZIP code: ${v("zip")}\nService: ${v("service")}` +
      (v("notes") ? `\nNotes: ${v("notes")}` : "");
    if (isPhone) { $("#after").hidden = false; $("#after .said").textContent = ""; location.href = sms(message); }
    else showSheet(message);
  });

  /* ---------- service area, questions, reviews ---------- */
  if (S.nearbyCities.length) {
    const c = S.nearbyCities;
    const list = c.length > 2 ? `${c.slice(0, -1).join(", ")} and ${c.at(-1)}` : c.join(" and ");
    $("#area").textContent = `I’m based in San Marcos, CA, and I come to you. I also serve ${list}. Include your ZIP code when you text so I can confirm I can get there.`;
  }
  Object.entries(S.faq).forEach(([q, a]) => {
    if (!a) return;
    const d = document.createElement("details"); d.append(el("summary", q), el("p", a)); $("#faqs").append(d);
  });
  const links = [["Read Google Reviews", https(S.googleReadReviewsUrl)], ["Leave a Google Review", https(S.googleLeaveReviewUrl)]].filter(l => l[1]);
  links.forEach(([t, u]) => $("#gLinks").append(el("a", t, { href: u, className: "btn line", rel: "noopener" })));
  S.reviews.forEach(r => { const b = document.createElement("blockquote"); b.append(el("p", `“${r.quote}”`), el("footer", r.name)); $("#quotes").append(b); });
  if (S.reviews.length && !links.length) $("#reviews h2").textContent = "From customers";
  $("#reviews").hidden = !links.length && !S.reviews.length;

  /* ---------- structured data ---------- */
  const ld = $("#business"), data = JSON.parse(ld.textContent);
  if (S.phoneConfirmed) data.telephone = tel;
  S.nearbyCities.forEach(c => data.areaServed.push({ "@type": "City", name: `${c}, CA` }));
  ld.textContent = JSON.stringify(data);

  /* ---------- preview bar ---------- */
  const flags = [
    !S.phoneConfirmed && `Phone number: is ${pretty} right for texts and calls?`,
    !S.servicesConfirmed && "Services: do you offer all three now?",
    S.services.some(s => !s.price || !s.includes.length) && "Packages and prices: what’s included, and what does each cost?",
    !S.nearbyCities.length && "Nearby cities: only San Marcos is listed. Any others?",
    Object.values(S.faq).some(a => !a) && "FAQ answers: travel, water, power, time and payment.",
    !https(S.googleReadReviewsUrl) && "Google link for reading reviews.",
    !https(S.googleLeaveReviewUrl) && "Google link for leaving a review."
  ].filter(Boolean);
  if (S.preview || !S.phoneConfirmed || !S.servicesConfirmed) {
    document.head.append(Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" }));
    $("#flagCount").textContent = `${flags.length} ${flags.length === 1 ? "detail" : "details"}`;
    flags.forEach(f => $("#flags").append(el("li", f)));
    $("#preview").hidden = false;
  }

  /* ---------- menu ---------- */
  const nav = $("#nav"), menu = $("#menu");
  const setMenu = on => { nav.classList.toggle("on", on); menu.setAttribute("aria-expanded", on); menu.textContent = on ? "Close" : "Menu"; };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("on")));
  nav.addEventListener("click", e => e.target.closest("a") && setMenu(false));

  /* ---------- sticky button steps aside while the form is on screen ---------- */
  new IntersectionObserver(([e]) => $(".stick").classList.toggle("off", e.isIntersecting)).observe(form);

  /* ---------- photo viewer ---------- */
  const shots = $$("[data-shot] img"), viewer = $("#viewer"), big = $("#big"); let at = 0;
  const show = i => {
    at = (i + shots.length) % shots.length;
    big.src = shots[at].getAttribute("src").replace("-800.", "-1364."); big.alt = shots[at].alt;
    $("#pos").textContent = `${at + 1} of ${shots.length}`;
  };
  $$("[data-shot]").forEach(b => b.addEventListener("click", () => { show(+b.dataset.shot); viewer.showModal(); }));
  $("#prev").addEventListener("click", () => show(at - 1));
  $("#next").addEventListener("click", () => show(at + 1));
  viewer.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  $$("dialog").forEach(d => d.addEventListener("click", e => (e.target === d || e.target.closest("[data-close]")) && d.close()));
}

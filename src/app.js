// AXORAH site renderer. All copy comes from /site.json (built from content/*.json).
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let S = null;
let lang = (() => { try { return localStorage.getItem('axorah-lang') === 'ar' ? 'ar' : 'en'; } catch { return 'en'; } })();
const t = (v) => (v && (v[lang] || v.en)) || '';
const img = (p) => (p || '').startsWith('/') ? p : '/' + (p || '');

const links = () => ({
  wa: `https://wa.me/${S.settings.whatsapp_number}`,
  mail: `mailto:${S.settings.email}`,
  ig: `https://www.instagram.com/${S.settings.instagram}/`,
});
const tagLabel = (p) => t(p.type === 'concept' ? S.ui.concept_tag : S.ui.viz_tag);
const num = (i) => String(i + 1).padStart(2, '0');

function header(path) {
  const items = [['/', 'home'], ['/projects', 'projects'], ['/services', 'services'], ['/about', 'about'], ['/contact', 'contact']];
  const cur = (to) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'));
  return `<header class="ax-header">
    <a href="/" class="ax-brand" aria-label="AXORAH"><img src="/images/mark.jpg" alt="" class="ax-brand-mark"><span class="ax-brand-word" dir="ltr">AXORAH</span></a>
    <nav class="ax-nav" aria-label="Main">${items.map(([to, k]) => `<a href="${to}"${cur(to) ? ' aria-current="page"' : ''}>${esc(t(S.ui.nav[k]))}</a>`).join('')}</nav>
    <button type="button" class="ax-lang" data-lang-toggle lang="${lang === 'en' ? 'ar' : 'en'}" aria-label="${lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}">${esc(S.ui.language_button[lang])}</button>
  </header>`;
}

function footer() {
  const l = links(); const s = S.settings;
  return `<footer class="ax-footer">
    <div class="ax-footer-top"><img src="/images/mark.jpg" alt="" class="ax-footer-mark"><div><div class="ax-brand-word" dir="ltr">AXORAH</div><div class="ax-muted">${esc(t(S.ui.brand_tagline))}</div></div></div>
    <div class="ax-footer-row"><span>${esc(t(S.ui.location))}</span>
      <a href="${l.wa}" target="_blank" rel="noopener noreferrer" dir="ltr">WhatsApp ${esc(s.phone_shown)}</a>
      <a href="${l.mail}" dir="ltr">${esc(s.email)}</a>
      <a href="${l.ig}" target="_blank" rel="noopener noreferrer" dir="ltr">Instagram @${esc(s.instagram)}</a></div>
    <div class="ax-foot-signline" dir="ltr"><span class="ax-foot-signline-name">${esc((S.ui.founder_name || {}).en || '')}</span><span class="ax-foot-signline-role">${esc(t(S.ui.founder_title))}</span></div>
    <div class="ax-muted ax-small">© ${new Date().getFullYear()} ${esc(t(S.ui.rights))}</div>
  </footer>`;
}

const card = (p, i) => `<a href="/projects/${esc(p.slug)}" class="ax-card">
  <div class="ax-card-img"><img src="${esc(img(p.cover))}" alt="${esc(t(p.cover_alt))}" loading="lazy"></div>
  <div class="ax-card-meta"><span class="ax-num">${num(i)}</span><div><h3>${esc(t(p.title))}</h3><div class="ax-muted ax-small">${esc(t(p.category))}</div><div class="ax-tag">${esc(tagLabel(p))}</div></div></div></a>`;
const grid = () => `<div class="ax-grid">${S.projects.map(card).join('')}<div class="ax-card ax-card-empty"><span>${esc(t(S.ui.more_soon))}</span></div></div>`;
const pagehead = (title, lead) => `<section class="ax-pagehead"><h1>${esc(title)}</h1>${lead ? `<p>${esc(lead)}</p>` : ''}</section>`;
const process = () => `<section class="ax-section"><div class="ax-eyebrow">${esc(t(S.process.title))}</div><div class="ax-steps">${S.process.steps.map((s, i) => `<div class="ax-step"><div class="ax-step-n">0${i + 1}</div><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></div>`).join('')}</div></section>`;
const cta = () => `<section class="ax-cta"><h2>${esc(t(S.cta.title))}</h2><p>${esc(t(S.cta.text))}</p><a href="/contact" class="ax-btn">${esc(t(S.ui.start_brief_button))}</a></section>`;

function home() {
  return `<section class="ax-hero ax-hero-B">
    <div class="ax-hero-img"><div class="ax-lines"></div><img class="ax-hero-mark ax-mark-big" src="/images/mark.jpg" alt=""></div>
    <div class="ax-hero-copy"><div class="ax-eyebrow" dir="ltr">${esc(S.ui.descriptor_en)}</div><h1>${esc(t(S.ui.brand_tagline))}</h1><p>${esc(t(S.ui.hero_lead))}</p>
      <div class="ax-actions"><a href="/projects" class="ax-btn">${esc(t(S.ui.view_projects_button))}</a><a href="/contact" class="ax-btn ax-btn-ghost">${esc(t(S.ui.start_brief_button))}</a></div></div>
  </section>
  <section class="ax-light"><div class="ax-eyebrow ax-eyebrow-dark">${esc(t(S.home.statement_label))}</div><p class="ax-statement">${esc(t(S.home.statement))}</p></section>
  <section class="ax-section"><div class="ax-row-head"><div class="ax-eyebrow">${esc(t(S.home.selected_title))}</div><a href="/projects" class="ax-link">${esc(t(S.home.all_projects_link))}</a></div>${grid()}<p class="ax-note">${esc(t(S.ui.viz_note))}</p></section>
  ${process()}${cta()}`;
}
const projects = () => `${pagehead(t(S.ui.nav.projects), t(S.ui.viz_note))}<section class="ax-section">${grid()}</section>${cta()}`;

function project(slug) {
  const i = S.projects.findIndex((p) => p.slug === slug);
  if (i < 0) return home();
  const p = S.projects[i]; const nx = S.projects[(i + 1) % S.projects.length];
  const gal = (p.gallery || []).filter((g) => g && g.image);
  const meta = [num(i), p.year ? esc(p.year) : '', esc(tagLabel(p))].filter(Boolean).join(' · ');
  return `<section class="ax-pagehead"><a href="/projects" class="ax-link">${lang === 'ar' ? '→' : '←'} ${esc(t(S.ui.back_to_projects))}</a>
    <div class="ax-eyebrow">${meta}</div><h1>${esc(t(p.title))}</h1><div class="ax-muted">${esc(t(p.category))}</div></section>
  <section class="ax-project-hero"><img src="${esc(img(p.cover))}" alt="${esc(t(p.cover_alt))}"></section>
  <section class="ax-light"><p class="ax-statement ax-statement-sm">${esc(t(p.description))}</p><p class="ax-note ax-note-dark">${esc(t(S.ui.viz_note))}</p></section>
  ${gal.length ? `<section class="ax-section"><div class="ax-gallery">${gal.map((g) => `<figure class="${g.wide ? 'is-wide' : ''}"><img src="${esc(img(g.image))}" alt="${esc(t(g.alt))}" loading="lazy"><figcaption>${esc(t(g.caption))}</figcaption></figure>`).join('')}</div></section>` : ''}
  <section class="ax-section ax-next"><div class="ax-eyebrow">${esc(t(S.ui.next_project))}</div><a href="/projects/${esc(nx.slug)}" class="ax-next-link">${esc(t(nx.title))} ${lang === 'ar' ? '←' : '→'}</a></section>`;
}

const services = () => `${pagehead(t(S.ui.nav.services), t(S.ui.hero_lead))}<section class="ax-section"><div class="ax-services">${S.services.services.map((s, i) => `<div class="ax-service"><div class="ax-step-n">0${i + 1}</div><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p><ul>${(s.items || []).map((it) => `<li>${esc(t(it))}</li>`).join('')}</ul></div>`).join('')}</div></section>${process()}${cta()}`;

const about = () => `${pagehead(t(S.about.title))}<section class="ax-light"><p class="ax-statement">${esc(t(S.about.paragraph_1))}</p><p class="ax-body-dark">${esc(t(S.about.paragraph_2))}</p></section>
  <section class="ax-section"><div class="ax-eyebrow">${esc(t(S.about.values_title))}</div><div class="ax-steps">${S.about.values.map((v) => `<div class="ax-step"><h3>${esc(t(v.title))}</h3><p>${esc(t(v.text))}</p></div>`).join('')}</div></section>${cta()}`;

function contact() {
  const c = S.contact; const s = S.settings; const l = links();
  return `${pagehead(t(c.title), t(c.lead))}<section class="ax-section ax-two">
    <div><div class="ax-eyebrow">${esc(t(c.brief_title))}</div><ol class="ax-brief">${c.brief_items.map((b) => `<li>${esc(t(b))}</li>`).join('')}</ol></div>
    <div><div class="ax-eyebrow">${esc(t(c.reach_title))}</div><dl class="ax-facts">
      <div><dt>${esc(t(c.phone_label))}</dt><dd dir="ltr"><a href="${l.wa}" target="_blank" rel="noopener noreferrer">${esc(s.phone_shown)}</a></dd></div>
      <div><dt>${esc(t(c.email_label))}</dt><dd dir="ltr"><a href="${l.mail}">${esc(s.email)}</a></dd></div>
      <div><dt>Instagram</dt><dd dir="ltr"><a href="${l.ig}" target="_blank" rel="noopener noreferrer">@${esc(s.instagram)}</a></dd></div></dl>
      <div class="ax-actions"><a class="ax-btn" href="${l.wa}" target="_blank" rel="noopener noreferrer">${esc(t(c.whatsapp_button))}</a><a class="ax-btn ax-btn-ghost" href="${l.mail}">${esc(t(c.email_button))}</a></div></div></section>`;
}

function page(path) {
  if (path === '/projects') return projects();
  if (path.startsWith('/projects/')) return project(path.slice(10).replace(/\/$/, ''));
  if (path === '/services') return services();
  if (path === '/about') return about();
  if (path === '/contact') return contact();
  return home();
}

// Entrance motion: blocks fade and rise once as they scroll into view, and the
// hero backdrop settles from a hair-larger scale. One observer per render, and
// nothing at all when the visitor has asked their device for reduced motion.
// The reveal class is only ever added from here, so if this code never runs the
// page simply shows everything, statically.
let revealObserver = null;

function applyMotion() {
  if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
  const main = document.querySelector('main');
  if (!main) return;
  const blocks = [...main.children].filter((el) => el.tagName === 'SECTION' && !el.classList.contains('ax-hero'));
  const footer = document.querySelector('.ax-footer');
  if (footer) blocks.push(footer);
  if (!blocks.length) return;

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    blocks.forEach((el) => el.classList.add('ax-reveal', 'is-in'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      revealObserver.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  for (const el of blocks) { el.classList.add('ax-reveal'); revealObserver.observe(el); }
}

function render() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('root').innerHTML = `<div class="ax-root" lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${header(path)}<main>${page(path)}</main>${footer()}</div>`;
  applyMotion();
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-lang-toggle]')) {
    lang = lang === 'en' ? 'ar' : 'en';
    try { localStorage.setItem('axorah-lang', lang); } catch { /* ignore */ }
    render();
    return;
  }
  const a = e.target.closest('a[href]');
  if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || /\.\w+$/.test(u.pathname)) return;
  e.preventDefault();
  history.pushState({}, '', u.pathname);
  render();
  window.scrollTo(0, 0);
});
window.addEventListener('popstate', render);

fetch('/site.json').then((r) => r.json()).then((d) => { S = d; render(); });

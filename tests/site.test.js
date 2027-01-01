const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

test('portfolio identifies Prathist and expert focus', () => {
  assert.match(html, /Prathist Gowda Ashwath Narayana/);
  assert.match(html, /AJO \/ CJA \/ AEP Developer/);
  assert.match(html, /Adobe Certified Expert/);
});

test('hero evidence metrics are accurate and specific', () => {
  assert.match(html, /<strong>11<\/strong><span>flagship systems<\/span>/);
  assert.match(html, /<strong>143<\/strong><span>flagship tests<\/span>/);
  assert.match(html, /<strong>10<\/strong><span>live demos<\/span>/);
  assert.match(html, /CI<\/strong><span>on every repo<\/span>/);
  assert.match(html, /14 tests · CI/);
  assert.match(html, /10 tests · CI/);
  assert.match(html, /13 tests · CI/);
  assert.match(html, /15 tests · CI/);
  assert.match(html, /14 tests · CI/);
// 14 + 14 + 14 + 10 + 13 + 15 + 15 + 14 + 12 + 12 + 10 = 143 flagship tests across 11 systems / 10 demos
  assert.match(html, /11 flagship systems · 143 tests · 10 live demos/);
});

test('evidence chain flow is XDM identity consent AJO CJA', () => {
  assert.match(html, /XDM → Identity → Consent → AJO → CJA/);
  for (const label of ['XDM contract', 'Identity graph', 'Consent proof', 'AJO execution', 'CJA proof']) {
    assert.ok(html.includes(label), label);
  }
});

test('interactive project explorer filters all flagship categories', () => {
  for (const filter of ['all', 'ajo', 'identity', 'xdm', 'consent', 'case-studies', 'cja', 'healthcare']) {
    assert.ok(html.includes(`data-filter="${filter}"`), filter);
  }
  for (const category of ['ajo', 'identity', 'xdm', 'consent', 'case-studies cja', 'case-studies healthcare']) {
    assert.ok(html.includes(`data-category="${category}"`), category);
  }
  assert.match(html, /aria-live="polite"/);
  assert.match(js, /card\.hidden/);
  assert.match(js, /aria-pressed/);
});

test('each flagship card has problem system evidence demo and repo', () => {
  assert.equal((html.match(/<dt>Problem<\/dt>/g) || []).length, 11);
  assert.equal((html.match(/<dt>System<\/dt>/g) || []).length, 11);
  assert.match(html, /Deterministic reconciliation proof engine/);
  assert.match(html, /sfmc-to-ajo-migration-proof/);
  assert.match(html, /Expert standard/);
  assert.match(html, /Credit One Bank/);
  assert.doesNotMatch(html, /Hashnode|Financial-services journey work|no bank\/client name/i);
  assert.equal((html.match(/<dt>Evidence<\/dt>/g) || []).length, 11);
  for (const repo of ['bank-ajo-campaign-journey-waterfall-proof', 'ajo-journey-failure-simulator', 'identity-graph-breakpoint-simulator', 'xdm-ingestion-contract-validator', 'consent-propagation-suppression-proof-engine', 'nec-athletics-cja-journey-analytics', 'sagility-healthcare-aep-ajo-readiness', 'rippling-acc-to-ajo-aep-migration', 'rippling-initial-ajo-cja-aep-issues-proof', 'altumind-launch-analytics-consent-proof']) {
    assert.ok(html.includes(`https://prathistgowda.github.io/${repo}/`), repo + ' demo');
    assert.ok(html.includes(`https://github.com/prathistgowda/${repo}`), repo + ' repo');
  }
});

test('projects are grouped inside companies in correct date order', () => {
  const companies = [...html.matchAll(/data-company="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(companies, ['credit-one-bank', 'sagility', 'new-england-college', 'rippling', 'altumind']);
  for (const head of ['Credit One Bank', 'Aug 2024–Present', 'Sagility', 'Jul 2023–May 2024', 'New England College', 'Apr–Jul 2023', 'Rippling', 'Jan 2021–Jul 2022', 'Altumind', 'Jan 2020–Jan 2021']) {
    assert.ok(html.includes(head), head);
  }
  // Sagility (Jul 2023–May 2024) comes before NEC (Apr–Jul 2023); Rippling holds both its projects
  assert.ok(html.indexOf('data-company="sagility"') < html.indexOf('data-company="new-england-college"'));
  const rippling = html.slice(html.indexOf('data-company="rippling"'), html.indexOf('data-company="altumind"'));
  assert.ok(rippling.includes('rippling-acc-to-ajo-aep-migration') && rippling.includes('rippling-initial-ajo-cja-aep-issues-proof'));
  const bank = html.slice(html.indexOf('data-company="credit-one-bank"'), html.indexOf('data-company="sagility"'));
  for (const repo of ['bank-ajo-campaign-journey-waterfall-proof', 'sfmc-to-ajo-migration-proof', 'ajo-journey-failure-simulator', 'identity-graph-breakpoint-simulator', 'xdm-ingestion-contract-validator', 'consent-propagation-suppression-proof-engine']) {
    assert.ok(bank.includes(repo), repo + ' inside Credit One Bank group');
  }
  assert.match(html, /Projects are grouped inside the company where the work happened, newest first/);
  assert.doesNotMatch(html, /\d+ projects?\b|six (from )?Credit One|two (from )?Rippling/i);
  assert.match(js, /company-group/);
  assert.match(css, /\.company-group/);
});

test('current-focus expert topics are present', () => {
  for (const topic of ['Agentic AI governance', 'Consent as live state', 'Identity resolution', 'Real-time decisioning', 'Failure injection', 'Trusted measurement']) {
    assert.ok(html.includes(topic), topic);
  }
});

test('writing contact certifications and honesty are correct', () => {
  for (const url of ['https://github.com/prathistgowda', 'https://www.linkedin.com/in/prathist', 'https://medium.com/@prathist', 'https://prathist.substack.com/']) {
    assert.ok(html.includes(url), url);
  }
  assert.match(html, /Synthetic examples only/);
  assert.match(html, /AD0-E606/);
  assert.match(html, /AD0-E604/);
  assert.match(html, /PMI Authorized/);
  assert.match(html, /PMI &amp; LL Authorized/); assert.doesNotMatch(html,/PMI &amp; LI Authorized/); assert.match(html,/50K–1M\+.*journey reach/); assert.match(html,/300K\+.*profiles/); assert.doesNotMatch(html,/Architecture decisions|System architecture/);
  assert.match(html, /Adobe Tags \(Launch\)/); assert.match(html, /Campaign &amp; migration/);
  assert.doesNotMatch(html, /testimonial|trusted by|client logos/i);
  // NEC + Sagility are dated case-study flagships inside the explorer, not a separate earlier-work section
  assert.doesNotMatch(html, /id="earlier-work"|Earlier Adobe work|not counted in the flagship/);
  assert.match(html, /NEC Athletics CJA Journey Analytics · Apr–Jul 2023/);
  assert.match(html, /college-side CJA reporting/);
  assert.match(html, /https:\/\/athletics\.nec\.edu\//);
  assert.match(html, /illustrative\/synthetic, not official NEC data/);
  assert.match(html, /Sagility Healthcare AEP\/AJO Readiness · Jul 2023–May 2024/);
  assert.match(html, /illustrative 300K\+ healthcare-profile scale/);
  assert.match(html, /HIPAA-aware data handling/);
  assert.match(html, /no client, PHI, or confidential details/);
  assert.match(html, /Rippling ACC → AJO\/AEP Migration · Jan 2021–Jul 2022/); assert.match(html, /Altumind Launch \/ Analytics Consent Proof · Jan 2020–Jan 2021/); assert.match(html, /no AEP\/AJO\/CJA claims for this period/); assert.doesNotMatch(html, /Roche/); assert.match(html, /SFMC-to-AJO\/AEP migration/); assert.match(html, /The Sendoff Was Still in SFMC/);
  assert.match(html, /simulators themselves were not used in those projects; no client data\/official endorsement/);
});

test('modern accessible responsive design has no external dependencies', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /Skip to main content/);
  assert.match(html, /<main id="main" tabindex="-1">/);
  assert.match(html, /<nav aria-label="Primary">/);
  assert.match(html, /alt="Prathist Gowda Ashwath Narayana speaking with a microphone"/);
  assert.match(css, /backdrop-filter/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /forced-colors/);
  assert.match(css, /@media\(max-width:720px\)/);
  assert.doesNotMatch(html, /<script src="https?:|<link rel="stylesheet" href="https?:/i);
  assert.ok(fs.existsSync(path.join(root, 'styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'app.js')));
  // SEO / social / discovery layer
  assert.match(html, /rel="canonical" href="https:\/\/prathistgowda\.github\.io\/"/);
  assert.match(html, /property="og:image" content="https:\/\/prathistgowda\.github\.io\/assets\/og-card\.jpg"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="theme-color" content="#040914"/);
  assert.match(html, /rel="icon" href="favicon\.svg"/);
  assert.match(html, /rel="manifest" href="site\.webmanifest"/);
  assert.match(html, /"@type": "ProfilePage"/);
  assert.match(html, /"@type": "Person"/);
  for (const file of ['favicon.svg', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'assets/og-card.jpg', 'assets/project-ajo.jpg', 'assets/project-identity.jpg', 'assets/project-xdm.jpg', 'assets/project-consent.jpg', 'assets/project-nec.jpg', 'assets/project-sagility.jpg', 'assets/demo-ajo.gif', 'assets/demo-identity.gif', 'assets/demo-xdm.gif', 'assets/demo-consent.gif', 'assets/demo-nec.gif', 'assets/demo-sagility.gif']) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
  const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'site.webmanifest'), 'utf8'));
  assert.match(robots, /Sitemap: https:\/\/prathistgowda\.github\.io\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/prathistgowda\.github\.io\/<\/loc>/);
  assert.equal(manifest.theme_color, '#040914');
  assert.ok(html.includes('https://github.com/users/prathistgowda/projects/1'));
  for (const key of ['ajo', 'identity', 'xdm', 'consent', 'nec', 'sagility']) {
    assert.match(html, new RegExp(`assets/demo-${key}\\.gif`));
    assert.match(html, new RegExp(`data-static-preview="assets/project-${key}\\.jpg"`));
  }
  assert.equal((html.match(/class="project-preview"/g) || []).length, 11);
  assert.match(css, /\.project-preview img/);
  for (const repo of ['ajo-journey-failure-simulator', 'identity-graph-breakpoint-simulator', 'xdm-ingestion-contract-validator', 'consent-propagation-suppression-proof-engine', 'nec-athletics-cja-journey-analytics', 'sagility-healthcare-aep-ajo-readiness']) {
    assert.ok(html.includes(`https://github.com/prathistgowda/${repo}/releases/tag/v1.0.0`), repo + ' release');
  }
});

test('best-in-field additions: resume, channels, decisions, experience, writing', () => {
  assert.ok((html.match(/download="PrathistGowda-Resume\.pdf"/g) || []).length >= 3); assert.ok(!/data:application\/pdf;base64,/.test(html)); assert.ok((html.match(/href="PrathistGowda-Resume\.pdf"/g) || []).length >= 3);
  assert.ok(fs.existsSync(path.join(root, 'PrathistGowda-Resume.pdf')));
  for (const s of ['60-second path','Email · SMS · Push · In-app · Web · Code-based · Direct mail · WhatsApp','id="decisions"','Consent at send, not entry','Channel coverage','id="experience"','Experience behind','Your AJO Journey Sends Through SFMC','Consent Changed. The Journey Didn’t','AJO B2B Edition','Databricks','Adobe Tags (Launch)','App Builder']) assert.ok(html.includes(s), s);
  assert.doesNotMatch(html, /Campaign Standard|Adobe Target|Senior Software Engineer|initial-days/i);
});

test('failure lab, synthetic benchmarks, break-it tour, public evidence', () => {
  for (const id of ['failure-lab', 'benchmarks', 'break-it', 'evidence']) assert.ok(html.includes(`id="${id}"`), id);
  // severity filter wiring, scoped so it cannot clash with the project explorer
  for (const sev of ['all', 'critical', 'high', 'medium']) assert.ok(html.includes(`data-severity-filter="${sev}"`), sev);
  assert.equal((html.match(/class="lab-card"/g) || []).length, 9);
  assert.match(js, /data-severity-filter/);
  assert.match(js, /querySelectorAll\('\[data-filter\]'\)/);
  assert.match(html, /id="lab-status"[^>]*aria-live="polite"/);
  // benchmark table: verified deterministic counts summing to the hero total
  const bench = html.slice(html.indexOf('id="benchmarks"'), html.indexOf('id="break-it"'));
  const counts = [...bench.matchAll(/<td>(\d+)<\/td>/g)].map((m) => Number(m[1]));
  assert.deepEqual(counts, [14, 15, 15, 14, 13, 12, 12, 10, 10, 14, 14, 143]);
  assert.equal(counts.slice(0, 11).reduce((a, b) => a + b, 0), 143);
  assert.match(bench, /Method:/);
  assert.match(bench, /labelled synthetic fixtures/);
  assert.match(bench, /not production metrics/);
  assert.doesNotMatch(bench, /%|conversion rate|revenue/i);
  // guided tour: three steps, each with an expected verdict
  const tour = html.slice(html.indexOf('id="break-it"'), html.indexOf('id="expert-standard"'));
  assert.equal((tour.match(/Expected verdict:/g) || []).length, 3);
  assert.equal((tour.match(/tour-step/g) || []).length, 3);
  // public evidence: exact status only, SISIMPACT never claimed published
  const ev = html.slice(html.indexOf('id="evidence"'), html.indexOf('class="cta'));
  assert.match(ev, /AD0-E606/); assert.match(ev, /AD0-E604/);
  assert.match(ev, /Medium/); assert.match(ev, /The Identity Graph/);
  assert.match(ev, /Adobe Experience League contributor/);
  assert.match(ev, /accepted for presentation and publication consideration at SISIMPACT/);
  assert.match(ev, /Final publication is not claimed/);
  assert.doesNotMatch(ev, /published in|IEEE Xplore|testimonial/i);
  // no created/updated/posted date language anywhere new
  assert.doesNotMatch(html, /\b(created|updated|posted) (on|in) \d/i);
});

test('mobile proof fixes are in the stylesheet', () => {
  assert.match(css, /section\[id\]\{scroll-margin-top:104px\}/);
  assert.match(css, /\.nav nav\{flex-wrap:nowrap;overflow-x:auto/);
  assert.match(css, /\.lab-grid,\.tour,\.evidence-grid\{grid-template-columns:1fr\}/);
  assert.match(css, /footer nav a[^}]*min-height:44px/);
  assert.match(css, /html\{overflow-x:hidden\}/);
});

test('audit guards: no stale counts, SFMC CI, manifest and preview wording', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const manifestText = fs.readFileSync(path.join(root, 'site.webmanifest'), 'utf8');
  const pkg = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
  for (const text of [html, readme, manifestText, pkg]) {
    assert.doesNotMatch(text, /\b127\b|\b131\b/);
    assert.match(text, /143/);
  }
  assert.match(html, /AJO Migration · Sendoff<\/span><span class="tests">14 tests · CI<\/span>/);
  assert.match(manifestText, /11 flagship synthetic systems, 143 tests, 10 live demos/);
  assert.match(readme, /\[PrathistGowda-Resume\.pdf\]\(PrathistGowda-Resume\.pdf\)/);
  assert.match(html, /Every flagship states its problem, system and evidence/);
  for (const svg of ['assets/project-rippling.svg', 'assets/project-rippling-issues.svg']) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, svg), 'utf8'), /initial days/i, svg);
  }
  assert.doesNotMatch(html, /architect/i);
  assert.doesNotMatch(readme, /architect/i);
  assert.doesNotMatch(html, /\bIndia\b|Bengaluru|Belgaum/i);
  assert.match(html, /At Credit One Bank, I build and own/);
  assert.match(html, /Credit One Bank · Aug 2024–Present/);
  assert.match(html, /PMI &amp; LL Authorized/);
  assert.doesNotMatch(html, /<ol class="timeline">|<ul class="certs">/);
});

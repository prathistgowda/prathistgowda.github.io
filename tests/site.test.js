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

test('hero proof metrics are accurate and specific', () => {
  assert.match(html, /<strong>3<\/strong><span>flagship systems<\/span>/);
  assert.match(html, /<strong>29<\/strong><span>flagship tests<\/span>/);
  assert.match(html, /<strong>3<\/strong><span>live demos<\/span>/);
  assert.match(html, /CI<\/strong><span>on every repo<\/span>/);
  assert.match(html, /6 tests · CI/);
  assert.match(html, /10 tests · CI/);
  assert.match(html, /13 tests · CI/);
});

test('architecture flow is XDM identity AJO CJA', () => {
  assert.match(html, /XDM → Identity → AJO → CJA/);
  for (const label of ['XDM contract', 'Identity graph', 'AJO execution', 'CJA proof']) {
    assert.ok(html.includes(label), label);
  }
});

test('interactive project explorer filters all flagship categories', () => {
  for (const filter of ['all', 'ajo', 'identity', 'xdm']) {
    assert.ok(html.includes(`data-filter="${filter}"`), filter);
  }
  for (const category of ['ajo', 'identity', 'xdm']) {
    assert.ok(html.includes(`data-category="${category}"`), category);
  }
  assert.match(html, /aria-live="polite"/);
  assert.match(js, /card\.hidden/);
  assert.match(js, /aria-pressed/);
});

test('each flagship card has problem system evidence demo and repo', () => {
  assert.equal((html.match(/<dt>Problem<\/dt>/g) || []).length, 3);
  assert.equal((html.match(/<dt>System<\/dt>/g) || []).length, 3);
  assert.equal((html.match(/<dt>Evidence<\/dt>/g) || []).length, 3);
  for (const repo of ['ajo-journey-failure-simulator', 'identity-graph-breakpoint-simulator', 'xdm-ingestion-contract-validator']) {
    assert.ok(html.includes(`https://prathistgowda.github.io/${repo}/`), repo + ' demo');
    assert.ok(html.includes(`https://github.com/prathistgowda/${repo}`), repo + ' repo');
  }
});

test('hot 2026 expert topics are present', () => {
  for (const topic of ['Agentic AI governance', 'Consent as live state', 'Identity resolution', 'Real-time decisioning', 'Failure injection', 'Trusted measurement']) {
    assert.ok(html.includes(topic), topic);
  }
});

test('writing contact certifications and honesty are correct', () => {
  for (const url of ['https://github.com/prathistgowda', 'https://www.linkedin.com/in/prathist', 'https://medium.com/@prathist', 'https://prathist.substack.com/', 'https://prathist.hashnode.dev/']) {
    assert.ok(html.includes(url), url);
  }
  assert.match(html, /Synthetic examples only/);
  assert.match(html, /AD0-E606/);
  assert.match(html, /AD0-E604/);
  assert.doesNotMatch(html, /testimonial|trusted by|client logos/i);
});

test('modern accessible responsive design has no external dependencies', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /Skip to projects/);
  assert.match(css, /backdrop-filter/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media\(max-width:720px\)/);
  assert.doesNotMatch(html, /<script src="https?:|<link[^>]+href="https?:/i);
  assert.ok(fs.existsSync(path.join(root, 'styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'app.js')));
});

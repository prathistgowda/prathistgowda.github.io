const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('portfolio identifies Prathist and expert focus', () => {
  assert.match(html, /Prathist Gowda/);
  assert.match(html, /AJO \/ CJA \/ AEP Developer/);
  assert.match(html, /Adobe Certified Expert/);
});

test('all flagship live demos and repositories are linked', () => {
  for (const repo of ['ajo-journey-failure-simulator','identity-graph-breakpoint-simulator','xdm-ingestion-contract-validator']) {
    assert.ok(html.includes(`https://prathistgowda.github.io/${repo}/`), repo + ' demo');
    assert.ok(html.includes(`https://github.com/prathistgowda/${repo}`), repo + ' repo');
  }
});

test('writing and contact links are correct', () => {
  for (const url of ['https://github.com/prathistgowda','https://www.linkedin.com/in/prathist','https://medium.com/@prathist','https://prathist.substack.com/','https://prathist.hashnode.dev/']) {
    assert.ok(html.includes(url), url);
  }
});

test('honesty note and certifications present, no client claims', () => {
  assert.match(html, /Synthetic examples only/);
  assert.match(html, /AD0-E606/);
  assert.match(html, /AD0-E604/);
  assert.doesNotMatch(html, /testimonial|trusted by|client logos/i);
});

test('accessible structure and local assets exist', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /Skip to projects/);
  assert.ok(fs.existsSync(path.join(root, 'styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'app.js')));
});

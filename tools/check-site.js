#!/usr/bin/env node
/*
 * tools/check-site.js
 * Dependency-free static checks for the personal website (no npm packages).
 * Usage (from the repository root):  node tools/check-site.js
 * Covers parts of: T-03 (i18n keys), T-05 (placeholders), T-06 (links), T-09 (alt, lang, h1),
 * T-14 (private data patterns), T-15 (external resources, rel attributes).
 * It does NOT replace manual tests (language switching, mobile layout, keyboard, browsers).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(process.cwd(), 'htdocs');
const results = [];
const add = (id, ok, msg) => results.push({ id, ok, msg });

if (!fs.existsSync(ROOT)) {
  console.error('htdocs folder not found. Run this from the repository root.');
  process.exit(2);
}

const read = (p) => fs.readFileSync(p, 'utf8');
const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));

// ---- T-03: i18n key parity and empty/TODO values ----
function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else out[key] = String(v);
  }
  return out;
}
const langs = ['kk', 'ru', 'en'];
const dicts = {};
for (const l of langs) {
  const f = path.join(ROOT, 'i18n', `${l}.json`);
  try {
    dicts[l] = flatten(JSON.parse(read(f)));
  } catch (e) {
    add('T-03', false, `${l}.json cannot be read or parsed: ${e.message}`);
  }
}
if (langs.every((l) => dicts[l])) {
  const base = Object.keys(dicts.en).sort();
  let keysMatch = true;
  for (const l of ['kk', 'ru']) {
    const keys = Object.keys(dicts[l]).sort();
    const missing = base.filter((k) => !keys.includes(k));
    const extra = keys.filter((k) => !base.includes(k));
    if (missing.length || extra.length) {
      keysMatch = false;
      add('T-03', false, `${l}: missing [${missing.join(', ')}], extra [${extra.join(', ')}]`);
    }
  }
  if (keysMatch) add('T-03', true, `Identical key sets in kk, ru, en (${base.length} keys)`);

  for (const l of langs) {
    const empty = Object.entries(dicts[l]).filter(([, v]) => v.trim() === '').map(([k]) => k);
    add('T-05', empty.length === 0, `${l}: ${empty.length ? 'empty values: ' + empty.join(', ') : 'no empty values'}`);
    const todo = Object.entries(dicts[l]).filter(([, v]) => /\[TODO|TODO:/i.test(v)).map(([k]) => k);
    add('T-05', todo.length === 0, `${l}: ${todo.length ? 'visible TODO in: ' + todo.join(', ') : 'no visible TODO placeholders'}`);
  }
  // Kazakh text should contain Kazakh-specific letters somewhere (sanity check for real translation)
  const kkAll = Object.values(dicts.kk).join(' ');
  add('T-15', /[әғқңөұүһі]/i.test(kkAll), 'kk.json contains Kazakh-specific letters (әғқңөұүһі)');
  // untranslated check: values identical to English in kk (excluding short names/URLs)
  const sameKk = Object.keys(dicts.kk).filter(
    (k) => dicts.kk[k] === dicts.en[k] && dicts.en[k].length > 25 && !/^https?:/.test(dicts.en[k])
  );
  add('T-01', sameKk.length === 0, `kk strings identical to English (possibly untranslated): ${sameKk.length ? sameKk.join(', ') : 'none'}`);
  const sameRu = Object.keys(dicts.ru).filter(
    (k) => dicts.ru[k] === dicts.en[k] && dicts.en[k].length > 25 && !/^https?:/.test(dicts.en[k])
  );
  add('T-01', sameRu.length === 0, `ru strings identical to English (possibly untranslated): ${sameRu.length ? sameRu.join(', ') : 'none'}`);
}

// ---- Per-page checks ----
for (const page of pages) {
  const html = read(path.join(ROOT, page));
  const name = page;

  add('T-09', /<html[^>]*\blang=/i.test(html), `${name}: html has lang attribute`);
  add('T-15', /<meta[^>]*charset=["']?utf-8/i.test(html), `${name}: UTF-8 charset declared`);
  add('T-09', /<title>[^<]+<\/title>/i.test(html), `${name}: has a non-empty <title>`);
  add('T-09', /<meta[^>]*name=["']description["']/i.test(html), `${name}: has meta description`);
  add('T-09', /<meta[^>]*name=["']viewport["']/i.test(html), `${name}: has viewport meta`);

  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  add('T-09', h1 === 1, `${name}: exactly one h1 (found ${h1})`);

  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => !/\balt=/i.test(t));
  add('T-09', noAlt.length === 0, `${name}: all ${imgs.length} images have alt`);

  // external resources (should be none besides normal links)
  const ext = [];
  for (const m of html.matchAll(/<(script|link|img|iframe|source)\b[^>]*(?:src|href)=["'](https?:\/\/[^"']+)["']/gi)) {
    if (m[1].toLowerCase() === 'link' && !/rel=["']?stylesheet|rel=["']?preload|rel=["']?icon/i.test(m[0])) continue;
    ext.push(m[2]);
  }
  add('T-15', ext.length === 0, `${name}: no external scripts, styles, images, frames${ext.length ? ' (found: ' + ext.join(', ') + ')' : ''}`);

  // target=_blank links need rel
  const blanks = html.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
  const badRel = blanks.filter((t) => !/rel=["'][^"']*noopener[^"']*noreferrer|rel=["'][^"']*noreferrer[^"']*noopener/i.test(t));
  add('T-06', badRel.length === 0, `${name}: ${blanks.length} target=_blank links all have rel="noopener noreferrer"`);

  // local links exist
  const missing = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) continue;
    let p = href.split('#')[0].split('?')[0];
    if (!p) continue;
    p = p.endsWith('/') ? p + 'index.html' : p;
    const target = p.startsWith('/') ? path.join(ROOT, p) : path.join(ROOT, p);
    if (!fs.existsSync(target)) missing.push(href);
  }
  add('T-06', missing.length === 0, `${name}: local links exist${missing.length ? ' (missing: ' + missing.join(', ') + ')' : ''}`);

  // visible TODO in markup
  add('T-05', !/\[TODO/i.test(html), `${name}: no [TODO] text in HTML markup`);

  // inline event handlers / innerHTML are bad practice
  add('T-15', !/\son\w+=["']/i.test(html), `${name}: no inline event handlers`);
}

// ---- JS checks ----
const jsDir = path.join(ROOT, 'js');
if (fs.existsSync(jsDir)) {
  for (const f of fs.readdirSync(jsDir).filter((x) => x.endsWith('.js'))) {
    const code = read(path.join(jsDir, f));
    add('T-15', !/\.innerHTML\s*=/.test(code), `js/${f}: no innerHTML assignments (use textContent)`);
    add('T-15', !/\beval\(|new Function\(/.test(code), `js/${f}: no eval or new Function`);
    add('T-15', !/https?:\/\/(?!github\.com|t\.me)/i.test(code.replace(/\/\/.*$/gm, '')), `js/${f}: no unexpected external URLs`);
  }
}

// ---- T-14: private data patterns across htdocs text files ----
const patterns = [
  ['phone number', /(?:\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/],
  ['email address', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ['student ID like 8 digits', /\b\d{8}\b/],
  ['GPA/grade words', /\bGPA\b|\bтранскрипт\b|\btranscript\b/i],
];
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(html|css|js|json|txt|htaccess)$/i.test(e.name) || e.name === '.htaccess') out.push(p);
  }
  return out;
}
const files = walk(ROOT);
for (const [label, re] of patterns) {
  const hits = files.filter((f) => re.test(read(f))).map((f) => path.relative(ROOT, f));
  add('T-14', hits.length === 0, `no ${label} found${hits.length ? ' (check: ' + hits.join(', ') + ')' : ''}`);
}

// ---- required files ----
for (const f of ['index.html', 'education.html', 'subjects.html', 'activities.html', 'projects.html', 'plans.html', 'contact.html', '404.html', '.htaccess', 'robots.txt']) {
  add('T-04', fs.existsSync(path.join(ROOT, f)), `htdocs/${f} exists`);
}

// ---- report ----
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  [${r.id}]  ${r.msg}`);
}
console.log(`\n${results.length - failed} passed, ${failed} failed (${results.length} checks)`);
console.log('Note: pages whose h1 or navigation is injected by JavaScript may need a manual look.');
process.exit(failed ? 1 : 0);

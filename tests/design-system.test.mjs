import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), 'utf8');
const walk = (dir) =>
  readdirSync(join(root, dir)).flatMap((f) => {
    const p = join(dir, f);
    return statSync(join(root, p)).isDirectory() ? walk(p) : [p];
  });

test('design tokens define primary/secondary used across the app', () => {
  const css = read('src/index.css');
  assert.match(css, /@theme/);
  assert.match(css, /--color-primary:/);
  assert.match(css, /--color-secondary:/);
  assert.match(css, /--color-primary-600:/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});

test('no generic brand gradients or rainbow brand colours remain', () => {
  for (const f of walk('src').filter((x) => x.endsWith('.jsx'))) {
    const src = read(f);
    assert.doesNotMatch(src, /bg-gradient-to-[a-z]+ from-(primary|indigo|purple|blue)/, f);
    assert.doesNotMatch(src, /\b(bg|text|border)-(indigo|blue|purple)-\d+/, f);
  }
});

test('no emoji icons or invented stats in user-facing pages', () => {
  const emoji = /[\u{1F000}-\u{1FAFF}]/u;
  for (const f of [
    'src/components/home/HeroSection.jsx',
    'src/components/home/RecommendedEvents.jsx',
    'src/Pages/shop/Shop.jsx',
    'src/Pages/static/Home.jsx',
  ]) {
    assert.doesNotMatch(read(f), emoji, f);
  }
  const all = walk('src').filter((x) => x.endsWith('.jsx')).map(read).join('\n');
  assert.doesNotMatch(all, /100K\+|5000\+ exclusive|sampleEvents|For demo, use code/);
});

test('destructive actions use ConfirmDialog, not window.confirm, in routed pages', () => {
  for (const f of [
    'src/Pages/admin/AdminEvents.jsx',
    'src/Pages/admin/AdminProducts.jsx',
    'src/Pages/organizer/dashboard.jsx',
  ]) {
    const src = read(f);
    assert.match(src, /ConfirmDialog/, f);
    assert.doesNotMatch(src, /window\.confirm/, f);
  }
});

test('accessibility basics: skip link, main landmark, labelled icon buttons', () => {
  assert.match(read('src/App.jsx'), /skip-link/);
  assert.match(read('src/App.jsx'), /id="main-content"/);
  const header = read('src/components/common/Header.jsx');
  assert.match(header, /aria-label="Primary"/);
  assert.match(header, /aria-expanded/);
  assert.match(read('src/Pages/auth/Login.jsx'), /htmlFor="login-email"/);
  assert.match(read('src/Pages/auth/Login.jsx'), /aria-describedby/);
});

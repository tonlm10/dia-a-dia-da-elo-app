'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readApp } = require('./helpers.cjs');

test('todos os painéis ativos podem rolar verticalmente e mantêm seus cabeçalhos', () => {
  const css = readApp('elo-layout-v4.3.28.css');
  const rule = css.match(/#appContainer\s*>\s*\.panel\.active\s*\{([^}]*)\}/);
  assert.ok(rule, 'regra geral dos painéis ausente');
  assert.match(rule[1], /overflow-y:\s*auto\s*!important/);
  assert.match(rule[1], /-webkit-overflow-scrolling:\s*touch/);
  assert.match(css, /#appContainer\s*>\s*\.panel\.active\s*>\s*:is\(\.topTitle,\.csTop,\.pzTop\)\s*\{[^}]*position:\s*sticky\s*!important/);
});

test('os seis botões inferiores abrem painéis existentes', () => {
  const html = readApp('index.html');
  const nav = html.slice(html.indexOf('<nav>'), html.indexOf('</nav>'));
  const targets = [...nav.matchAll(/openPanel\('([^']+)'\s*,\s*'([^']+)'\)/g)].map(match => match[1]);
  assert.equal(targets.length, 6);
  for (const target of targets) assert.match(html, new RegExp(`<section\\s+id=["']${target}["']\\s+class=["']panel`), `painel de navegação ausente: ${target}`);
});

'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const css = fs.readFileSync(path.resolve(__dirname, '..', 'elo-layout-v4.3.28.css'), 'utf8');

test('catálogo de jogos permite rolagem vertical em paisagem', () => {
  assert.match(css, /@media\s+screen\s+and\s*\(orientation:\s*landscape\)[\s\S]*?#appContainer\s*>\s*#playPanel\.active\s*\{[^}]*overflow-y:\s*auto\s*!important/);
  assert.match(css, /#appContainer\s*>\s*#playPanel\.active\s*\{[^}]*touch-action:\s*pan-y/);
  assert.match(css, /#appContainer\s*>\s*#playPanel\.active\s*>\s*\.topTitle\s*\{[^}]*position:\s*sticky/);
  assert.match(css, /#appContainer\s*>\s*#playPanel\.active\s*>\s*\.card\s*\{[^}]*flex:\s*0\s+0\s+auto/);
});

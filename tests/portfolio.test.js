const test = require('node:test');
const assert = require('node:assert/strict');
const { renderPage } = require('../app/controllers/portfolioController');

test('all portfolio routes render a complete page', () => {
  for (const route of ['/', '/about', '/projects', '/contact']) {
    const html = renderPage(route);
    assert.match(html, /<!DOCTYPE html>/i);
    assert.match(html, /aria-current="page"/);
    assert.doesNotMatch(html, /\{\{\w+\}\}/);
  }
});
test('projects are rendered from the model', () => {
  assert.match(renderPage('/projects'), /Study Planner/);
});
test('unknown routes return null', () => {
  assert.equal(renderPage('/missing'), null);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { content, projects } from '../src/content.js';

test('the projects menu exposes each live demo exactly once', () => {
  assert.deepEqual(projects.map(p => p.name), ['QueryLens','HydroScope','Pikopy','İpucum','TaskFlow']);
  assert.equal(new Set(projects.map(p => p.url)).size, projects.length);
  for (const p of projects) {
    assert.equal(new URL(p.url).protocol, 'https:');
    assert.equal(content.projects.split('href="' + p.url + '"').length, 2);
    assert.ok(content.projects.includes('<h2>' + p.name + '</h2>'));
  }
  assert.match(projects[0].url, /example=customer-workload$/);
  assert.match(projects[1].url, /#replay$/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, routeFor, assetUrl, safeLink } from '../src/lib/routes.ts';
const projects = [{ id: 'commerce-01', section: 'e-commerce' as const }];
test('initial desktop stays closed and invalid routes do not open a window', () => {
  for (const hash of ['', '#', '#/', '#/unknown', '#/project/unknown', '#/e-commerce/extra', '#/project/commerce-01/nonsense']) assert.equal(parseRoute(hash, projects), null);
});
test('project result and process have independent reloadable addresses', () => {
  assert.deepEqual(parseRoute(routeFor('e-commerce', 'commerce-01'), projects), { section: 'e-commerce', projectId: 'commerce-01', tab: 'overview' });
  assert.deepEqual(parseRoute(routeFor('e-commerce', 'commerce-01', 'result'), projects), { section: 'e-commerce', projectId: 'commerce-01', tab: 'result' });
  assert.deepEqual(parseRoute(routeFor('e-commerce', 'commerce-01', 'process'), projects), { section: 'e-commerce', projectId: 'commerce-01', tab: 'process' });
  assert.equal(parseRoute(routeFor('e-commerce', 'commerce-01', 'ai-workflow'), projects)?.tab, 'ai-workflow');
  assert.equal(parseRoute(routeFor('e-commerce', 'commerce-01', 'detail-page'), projects)?.tab, 'detail-page');
});
test('local assets work at a root or subdirectory and hosted videos keep their URL', () => {
  assert.equal(assetUrl('/media/test.svg', '/'), '/media/test.svg');
  assert.equal(assetUrl('media/test.svg', '/portfolio/'), '/portfolio/media/test.svg');
  assert.equal(assetUrl('media/test.svg', './'), './media/test.svg');
  assert.equal(assetUrl('https://example.com/film.mp4', './'), 'https://example.com/film.mp4');
});
test('external content links reject executable URL schemes', () => {
  assert.equal(safeLink('javascript:alert(1)'), undefined);
  assert.equal(safeLink('https://example.com/work'), 'https://example.com/work');
  assert.equal(safeLink('mailto:public@example.com'), 'mailto:public@example.com');
});

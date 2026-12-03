import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp, isBlockedPath } from './server.js';

test('isBlockedPath blocks internal server files and allows site assets', () => {
  assert.equal(isBlockedPath('/server.js'), true);
  assert.equal(isBlockedPath('/package.json'), true);
  assert.equal(isBlockedPath('/node_modules/express/package.json'), true);
  assert.equal(isBlockedPath('/index.html'), false);
  assert.equal(isBlockedPath('/sprint-0/README.md'), false);
  assert.equal(isBlockedPath('/Dockerfile'), false);
  assert.equal(isBlockedPath('/evidencias/galeria-evidencias.jpg'), false);
});

test('Express server serves index.html, docs, images, and hides internal files', async () => {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  try {
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.match(homeHtml, /Proyecto Final SO \| Grupo 1/);

    const docRes = await fetch(`${baseUrl}/sprint-0/README.md`);
    assert.equal(docRes.status, 200);
    assert.match(docRes.headers.get('content-type') || '', /text\/plain/i);

    const dockerRes = await fetch(`${baseUrl}/Dockerfile`);
    assert.equal(dockerRes.status, 200);
    assert.match(dockerRes.headers.get('content-type') || '', /text\/plain/i);

    const imgRes = await fetch(`${baseUrl}/evidencias/galeria-evidencias.jpg`);
    assert.equal(imgRes.status, 200);
    assert.match(imgRes.headers.get('content-type') || '', /image\/jpeg/i);

    const vbDebianRes = await fetch(`${baseUrl}/sprint-1/imagenes/01-virtualbox-debian.webp`);
    assert.equal(vbDebianRes.status, 200);
    assert.match(vbDebianRes.headers.get('content-type') || '', /image\/webp/i);

    const vbKubuntuRes = await fetch(`${baseUrl}/sprint-1/imagenes/02-virtualbox-kubuntu.webp`);
    assert.equal(vbKubuntuRes.status, 200);
    assert.match(vbKubuntuRes.headers.get('content-type') || '', /image\/webp/i);

    const hiddenRes = await fetch(`${baseUrl}/server.js`);
    assert.equal(hiddenRes.status, 404);

    const pkgRes = await fetch(`${baseUrl}/package.json`);
    assert.equal(pkgRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

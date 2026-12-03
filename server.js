import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BLOCKED_TOP_LEVEL = new Set([
  'server.js',
  'server.test.js',
  'package.json',
  'package-lock.json',
  'metadata.json',
  'node_modules',
  '.playwright-cli',
  '.aistudio',
  '.git',
]);

const TEXT_EXTENSIONS = new Set(['.md', '.me', '.yaml', '.yml', '.sh']);

export function isBlockedPath(reqPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(reqPath);
  } catch {
    return true;
  }
  const normalized = path.posix.normalize(decoded);
  if (normalized.includes('..')) return true;
  const firstSegment = normalized.replace(/^\/+/, '').split('/')[0];
  return BLOCKED_TOP_LEVEL.has(firstSegment);
}

export function createApp(rootDir = __dirname) {
  const app = express();

  app.use((req, res, next) => {
    if (isBlockedPath(req.path)) {
      return res.status(404).send('Not found');
    }
    next();
  });

  app.use(
    express.static(rootDir, {
      index: 'index.html',
      setHeaders(res, filePath) {
        const ext = path.extname(filePath).toLowerCase();
        const base = path.basename(filePath);
        if (TEXT_EXTENSIONS.has(ext) || base === 'Dockerfile') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        }
      },
    })
  );

  app.get('/', (_req, res) => {
    res.sendFile(path.join(rootDir, 'index.html'));
  });

  return app;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectRun) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const app = createApp();
  app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
  });
}

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const routes = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/clock.js': ['clock.js', 'text/javascript; charset=utf-8']
};
export function makeServer() {
  return createServer(async (request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (path === '/health') {
      response.writeHead(200, {'Content-Type': 'application/json'});
      response.end(JSON.stringify({status: 'ok'}));
      return;
    }
    const route = routes[path];
    if (!route) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    try {
      const data = await readFile(new URL(`./${route[0]}`, import.meta.url));
      response.writeHead(200, {'Content-Type': route[1]});
      response.end(data);
    } catch {
      response.writeHead(500);
      response.end('Server error');
    }
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3000);
  makeServer().listen(port, '0.0.0.0', () => console.log(`Clock server: port ${port}`));
}

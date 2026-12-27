import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4399);

function readButtonLabel() {
  const src = fs.readFileSync(path.join(__dirname, 'Button.tsx'), 'utf8');
  const match = /<button[^>]*>([^<]+)<\/button>/.exec(src);
  return match?.[1]?.trim() || 'Submit';
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);

  if (url.pathname === '/graphql' && req.method === 'POST') {
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Set-Cookie': 'session=CANARY_LIVE_SESSION_999; HttpOnly',
    });
    res.end(
      JSON.stringify({
        data: null,
        errors: [{ message: 'Inventory lock failed', extensions: { code: 'CONFLICT' } }],
      }),
    );
    return;
  }

  if (url.pathname === '/gql-page') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><head><title>Checkout</title></head><body>
      <main><h1>Checkout</h1><p id="status">Loading...</p></main>
      <script>
        fetch('/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer CANARY_LIVE_JWT.aaa.bbb'
          },
          body: JSON.stringify({ query: 'mutation { lockInventory }' })
        });
      </script>
    </body></html>`);
    return;
  }

  const label = readButtonLabel();
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html><head><title>Project</title></head><body>
    <main>
      <h1>New Project</h1>
      <button id="submit">${label}</button>
    </main>
  </body></html>`);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`smoke app listening on http://127.0.0.1:${PORT}`);
});

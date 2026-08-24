import express, { type Request, type Response } from 'express';

export const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.type('html').send(`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>VS Playwrite App</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 2rem; background: #0f172a; color: #f8fafc; }
          main { max-width: 720px; margin: 0 auto; }
          a { color: #38bdf8; }
          form { display: flex; gap: 0.75rem; margin-top: 1rem; }
          input, button { padding: 0.6rem 0.8rem; border-radius: 6px; border: none; }
          button { cursor: pointer; background: #38bdf8; color: #082f49; font-weight: bold; }
          #result { margin-top: 1rem; font-weight: bold; }
        </style>
      </head>
      <body>
        <main>
          <h1>Welcome to your Express + TypeScript app</h1>
          <p>This server is running successfully and is ready for your next feature.</p>
          <p>Try <a href="/health">/health</a> for a JSON status check.</p>
          <form id="greeting-form">
            <input id="name" name="name" placeholder="Enter your name" />
            <button type="submit">Say hello</button>
          </form>
          <div id="result">Ready</div>
          <script>
            const form = document.getElementById('greeting-form');
            const result = document.getElementById('result');
            form.addEventListener('submit', async (event) => {
              event.preventDefault();
              const name = document.getElementById('name').value.trim() || 'world';
              const response = await fetch('/api/greeting/' + encodeURIComponent(name));
              const data = await response.json();
              result.textContent = data.message;
            });
          </script>
        </main>
      </body>
    </html>`);
});

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/greeting/:name', (req: Request, res: Response) => {
  const name = req.params.name || 'world';
  res.json({ message: `Hello, ${name}!` });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

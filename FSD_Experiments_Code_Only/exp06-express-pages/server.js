import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

async function serveHtml(fileName, res) {
  try {
    const filePath = path.join(__dirname, 'public', fileName);
    const content = await readFile(filePath, 'utf-8');
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(content);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
}

app.get('/', (req, res) => serveHtml('index.html', res));
app.get('/about', (req, res) => serveHtml('about.html', res));
app.get('/contact', (req, res) => serveHtml('contact.html', res));

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

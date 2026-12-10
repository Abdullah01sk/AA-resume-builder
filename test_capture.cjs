const express = require('./server/node_modules/express');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const distPath = path.join(__dirname, 'client', 'dist');
app.use(express.static(distPath));
app.use((req, res) => res.sendFile(path.join(distPath, 'index.html')));

const PORT = 5174;
const server = app.listen(PORT, '127.0.0.1', async () => {
  console.log(`Static server running on http://127.0.0.1:${PORT}`);
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const capture = (route, filename, width = 1280, height = 900) => {
    return new Promise((resolve) => {
      const outFile = path.join(outDir, filename);
      const url = `http://127.0.0.1:${PORT}${route}`;
      console.log(`Capturing ${url} -> ${filename}...`);

      const args = [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-zygote',
        '--disable-dev-shm-usage',
        '--run-all-compositor-stages-before-draw',
        '--virtual-time-budget=3000',
        `--window-size=${width},${height}`,
        `--screenshot=${outFile}`,
        url
      ];

      const chrome = spawn(chromePath, args);
      chrome.on('close', (code) => {
        const sz = fs.existsSync(outFile) ? fs.statSync(outFile).size : 0;
        console.log(`Saved ${filename}: ${sz} bytes (exit code ${code})`);
        resolve(outFile);
      });
    });
  };

  try {
    await capture('/', '01_home_hero.png', 1280, 800);
    await capture('/login', '02_login_view.png', 1280, 800);
    await capture('/builder', '03_builder_details.png', 1280, 950);
    await capture('/templates', '04_templates_catalog.png', 1280, 950);
    await capture('/preview', '05_preview_classic.png', 1280, 950);
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    server.close();
    console.log('Capture test finished.');
    process.exit(0);
  }
});

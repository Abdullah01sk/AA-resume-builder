const express = require('./server/node_modules/express');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const distPath = path.join(__dirname, 'client', 'dist');
app.use(express.static(distPath));
app.use((req, res) => res.sendFile(path.join(distPath, 'index.html')));

const server = app.listen(5173, async () => {
  console.log('Static server started on http://localhost:5173');
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const capture = (url, filename, width = 1280, height = 900) => {
    return new Promise((resolve) => {
      const outFile = path.join(outDir, filename);
      console.log(`Capturing ${url} -> ${filename}...`);
      const chrome = spawn(chromePath, [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        `--window-size=${width},${height}`,
        `--screenshot=${outFile}`,
        url
      ]);
      chrome.on('close', (code) => {
        const sz = fs.existsSync(outFile) ? fs.statSync(outFile).size : 0;
        console.log(`Saved ${filename}: ${sz} bytes (exit code ${code})`);
        resolve(outFile);
      });
    });
  };

  try {
    await capture('http://localhost:5173/', '01_home_page.png');
    await capture('http://localhost:5173/login', '02_login_page.png');
    await capture('http://localhost:5173/builder', '03_resume_builder_form.png');
    await capture('http://localhost:5173/templates', '04_templates_showcase.png');
    await capture('http://localhost:5173/preview', '05_preview_classic.png');
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    server.close();
    console.log('Capture test complete.');
    process.exit(0);
  }
});

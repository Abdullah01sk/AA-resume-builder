const express = require('./server/node_modules/express');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const distPath = path.join(__dirname, 'client', 'dist');
app.use(express.static(distPath));
app.use((req, res) => res.sendFile(path.join(distPath, 'index.html')));

const PORT = 5175;
const server = app.listen(PORT, '127.0.0.1', async () => {
  console.log(`Capture server running at http://127.0.0.1:${PORT}`);
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const capture = (route, filename, width = 1280, height = 900) => {
    return new Promise((resolve) => {
      const outFile = path.join(outDir, filename);
      const url = `http://127.0.0.1:${PORT}${route}`;

      const args = [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-zygote',
        '--disable-dev-shm-usage',
        '--run-all-compositor-stages-before-draw',
        '--virtual-time-budget=2500',
        `--window-size=${width},${height}`,
        `--screenshot=${outFile}`,
        url
      ];

      const chrome = spawn(chromePath, args);
      chrome.on('close', (code) => {
        const sz = fs.existsSync(outFile) ? fs.statSync(outFile).size : 0;
        console.log(`[Captured] ${filename} (${sz} bytes) - Route: ${route}`);
        resolve(outFile);
      });
    });
  };

  const tasks = [
    { route: '/', file: '01_home_hero.png', w: 1280, h: 800 },
    { route: '/login', file: '02_login_page.png', w: 1280, h: 850 },
    { route: '/builder?section=personal', file: '03_builder_personal.png', w: 1280, h: 950 },
    { route: '/builder?section=education', file: '04_builder_education.png', w: 1280, h: 950 },
    { route: '/builder?section=experience', file: '05_builder_experience.png', w: 1280, h: 950 },
    { route: '/builder?section=skills', file: '06_builder_skills.png', w: 1280, h: 950 },
    { route: '/builder?section=projects', file: '07_builder_projects.png', w: 1280, h: 950 },
    { route: '/builder?section=certifications', file: '08_builder_certifications.png', w: 1280, h: 950 },
    { route: '/templates', file: '09_templates_catalog.png', w: 1280, h: 950 },
    { route: '/templates?category=Study+Abroad', file: '10_templates_study_abroad.png', w: 1280, h: 950 },
    { route: '/templates?category=Professional', file: '11_templates_professional.png', w: 1280, h: 950 },
    { route: '/templates?category=Technical', file: '12_templates_technical.png', w: 1280, h: 950 },
    { route: '/preview?template=ivy-abroad', file: '13_preview_ivy_abroad.png', w: 1280, h: 1050 },
    { route: '/preview?template=oxford-academic', file: '14_preview_oxford_academic.png', w: 1280, h: 1050 },
    { route: '/preview?template=global-exchange', file: '15_preview_global_exchange.png', w: 1280, h: 1050 },
    { route: '/preview?template=stem-abroad', file: '16_preview_stem_abroad.png', w: 1280, h: 1050 },
    { route: '/preview?template=sidebar', file: '17_preview_navy_sidebar.png', w: 1280, h: 1050 },
    { route: '/preview?template=blue-columns', file: '18_preview_blue_columns.png', w: 1280, h: 1050 },
    { route: '/preview?template=academic', file: '19_preview_academic_grid.png', w: 1280, h: 1050 },
    { route: '/preview?template=editorial', file: '20_preview_editorial.png', w: 1280, h: 1050 },
    { route: '/preview?template=classic', file: '21_preview_classic.png', w: 1280, h: 1050 },
    { route: '/preview?template=modern', file: '22_preview_insights_score.png', w: 1280, h: 1800 }
  ];

  try {
    for (const t of tasks) {
      await capture(t.route, t.file, t.w, t.h);
    }
  } catch (err) {
    console.error('Error during capture loop:', err);
  } finally {
    server.close();
    console.log('All screen captures completed successfully!');
    process.exit(0);
  }
});

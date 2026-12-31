import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

/** Chrome du système s'il existe (CI, conteneur), sinon le Chromium installé par `npx playwright install`. */
const chrome = process.env.CHROME_PATH || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const largeurs = [360, 375, 402, 1280];

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: chrome ? { executablePath: chrome } : {}
  },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 180_000,
    env: { VITE_SUPABASE_URL: '', VITE_SUPABASE_ANON_KEY: '' }
  },
  projects: largeurs.map((w) => ({
    name: `${w}px`,
    use: { viewport: { width: w, height: w < 1000 ? 800 : 900 }, isMobile: w < 1000, hasTouch: w < 1000 }
  }))
});

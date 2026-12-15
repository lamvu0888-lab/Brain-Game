import {defineConfig, devices} from '@playwright/test';

const origin = 'http://127.0.0.1:4173';
const chromiumPath = process.env.BQ_CHROMIUM_PATH;
// These two profiles drive full WebGL playthroughs. A shared software GPU
// can stall every page if three worlds render at once on the same runner.
// The separate browser jobs still run in parallel.
const projects = [
  {name:'phone-chromium', workers:1, use:{...devices['iPhone 13'],browserName:'chromium'}},
  {name:'tablet-chromium', use:{...devices['iPad (gen 7)'],browserName:'chromium'}},
  {name:'desktop-chromium', workers:1, use:{...devices['Desktop Chrome'],viewport:{width:1280,height:820}}},
  {name:'phone-webkit',use:{...devices['iPhone 13'],browserName:'webkit'}},
  {name:'tablet-webkit',use:{...devices['iPad (gen 7)'],browserName:'webkit'}},
];
if(chromiumPath) for(const project of projects.filter(p=>p.name.includes('chromium'))) {
  project.use.launchOptions = {executablePath:chromiumPath, args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
}

export default defineConfig({
  testDir:'tests/browser', timeout:60000, expect:{timeout:7000}, fullyParallel:false,
  workers:process.env.CI ? 3 : 2, retries:0, reporter:'list',
  use:{actionTimeout:9000,baseURL:origin+'/Brain-Game/', screenshot:'only-on-failure', trace:'retain-on-failure'},
  webServer:{command:'node tools/serve.mjs',url:origin+'/Brain-Game/',reuseExistingServer:!process.env.CI, timeout:15000},
  projects
});

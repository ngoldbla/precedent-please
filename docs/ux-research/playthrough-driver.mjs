import { chromium } from 'playwright-core';
import fs from 'node:fs';

const OUT = '/tmp/claude-0/-home-user-precedent-please/7b59f97a-81c6-5aba-85f6-24d1f494ac3c/scratchpad/shots';
fs.mkdirSync(OUT, { recursive: true });

// Correct stamp per case, keyed by caption (unique across the campaign).
const KEY = {
  "QuickTax Method v. FormFolks": "DISMISS",
  "Muralist Vane v. Poster Pirate": "INFRINGES",
  "Grumbly Foods v. Snack Rebel": "DISMISS",
  "Selden's Estate v. Baker": "DISMISS",
  "Yellowvane Directory v. QuickList": "DISMISS",
  "Curator Bell v. Cheap Anthology Co.": "INFRINGES",
  "StatVault v. BoxScore Bot": "DISMISS",
  "Rural Telephone v. Feist Publications": "DISMISS",
  "StreamGuard Studios v. Homereel": "FAIR_USE",
  "StreamGuard Studios v. BootlegBarn": "INFRINGES",
  "MonoSound v. BeatBazaar": "DISMISS",
  "Universal City Studios v. Sony": "FAIR_USE",
  "MemoirHouse v. The Daily Dispatch": "INFRINGES",
  "Senator Cray v. The Civic Review": "FAIR_USE",
  "Vellum Press v. Scoop Weekly": "INFRINGES",
  "Harper & Row v. The Nation": "INFRINGES",
  "Soggy the Frog Music v. The Ribbit Sisters": "FAIR_USE",
  "Anthem Records v. Karaoke King": "INFRINGES",
  "Golden Oldies v. Sneer Collective": "FAIR_USE",
  "Acuff-Rose Music v. Campbell": "FAIR_USE",
  "Photographer Rowan v. Sculptor Blyth": "INFRINGES",
  "Pop Idol Music v. The Spoofers": "FAIR_USE",
  "Illustrator Fenn v. Adman Cole": "INFRINGES",
  "Rogers v. Koons": "INFRINGES",
};
const SEL = { INFRINGES: '.stamp--infringes', FAIR_USE: '.stamp--fair_use', DISMISS: '.stamp--dismiss' };

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
  args: ['--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });

let n = 0;
const snap = async (name) => {
  const file = `${OUT}/${String(++n).padStart(2, '0')}_${name}.png`;
  await page.screenshot({ path: file });
  console.log('shot', file);
};
const getState = () =>
  page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const txt = (s) => (q(s)?.textContent || '').trim();
    if (q('.done')) return { kind: 'graduated' };
    if (q('.flash')) return { kind: 'flash', outcome: q('.flash--correct') ? 'upheld' : 'reversed', verdict: txt('.flash__verdict') };
    if (q('.epilogue')) return { kind: 'canonize' };
    if (q('.slip--collapsed')) return { kind: 'collapsed' };
    if (q('.slip--boss')) return { kind: 'bossIntro' };
    if (q('.slip')) return { kind: 'briefing', stamp: txt('.slip__stamp') };
    if (q('.stampbar')) return { kind: 'desk', caption: txt('.dossier__caption'), no: txt('.dossier__no'), boss: !!q('.dossier--boss') };
    return { kind: 'unknown' };
  });

// Instrumented plan: which special captures to take.
const shot = new Set();
let sawReversal = false, sawAuthentic = false, sawGrownDesk = false;

for (let step = 0; step < 400; step++) {
  const s = await getState();

  if (s.kind === 'briefing') {
    if (!shot.has('briefing1')) { shot.add('briefing1'); await snap('briefing_L1_onboarding'); }
    else if (s.stamp.includes('5')) { await snap('briefing_L5_parody'); }
    await page.click('.btn--primary');
    await page.waitForTimeout(120);
    continue;
  }

  if (s.kind === 'desk') {
    const ans = KEY[s.caption];
    // First case: demonstrate the terminology toggle (casual -> authentic -> back).
    if (s.caption === 'QuickTax Method v. FormFolks' && !sawAuthentic) {
      await snap('desk_L1S1_casual_terms');
      await page.click('.hud__toggle .seg:not(.seg--on)');
      await page.waitForTimeout(150);
      await snap('desk_L1S1_authentic_terms');
      await page.click('.hud__toggle .seg:not(.seg--on)'); // back to casual
      await page.waitForTimeout(150);
      sawAuthentic = true;
      // Deliberately mis-stamp to capture the teaching reversal + strike HUD.
      await page.click(SEL[ans === 'INFRINGES' ? 'DISMISS' : 'INFRINGES']);
      await page.waitForTimeout(200);
      continue;
    }
    // A grown-rulebook desk late in the campaign (L6 boss shows mis-cite + big rulebook).
    if (s.caption === 'Rogers v. Koons' && !sawGrownDesk) {
      sawGrownDesk = true;
      await snap('desk_L6_boss_miscite_grown_rulebook');
    }
    if (s.caption === 'Photographer Rowan v. Sculptor Blyth') {
      await snap('desk_L6S1_miscited_precedent');
    }
    await page.click(SEL[ans]);
    await page.waitForTimeout(180);
    continue;
  }

  if (s.kind === 'flash') {
    if (s.outcome === 'reversed' && !sawReversal) { sawReversal = true; await snap('flash_REVERSED_teaching'); }
    else if (s.outcome === 'upheld' && !shot.has('upheld')) { shot.add('upheld'); await snap('flash_UPHELD'); }
    await page.click('.btn--primary');
    await page.waitForTimeout(120);
    continue;
  }

  if (s.kind === 'bossIntro') {
    if (!shot.has('bossintro')) { shot.add('bossintro'); await snap('bossIntro_high_bench'); }
    await page.click('.btn--primary');
    await page.waitForTimeout(120);
    continue;
  }

  if (s.kind === 'canonize') {
    if (!shot.has('canon1')) { shot.add('canon1'); await snap('canonize_L1_reveal'); }
    // L6 canonize shows the "narrows earlier law" beat — capture it.
    const narrows = await page.evaluate(() => !!document.querySelector('.canon__narrows'));
    if (narrows) await snap('canonize_L6_narrows_overrule');
    await page.click('.btn--primary');
    await page.waitForTimeout(150);
    continue;
  }

  if (s.kind === 'collapsed') {
    await snap('docket_COLLAPSED');
    await page.click('.btn--primary');
    await page.waitForTimeout(150);
    continue;
  }

  if (s.kind === 'graduated') {
    await snap('graduated_career_complete');
    break;
  }

  await page.waitForTimeout(120);
}

await browser.close();
console.log('done, shots:', n);

const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1100, height: 1300 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8731/index.html'); await p.waitForTimeout(600);
  await p.click('.office-tab[data-office=morning]'); await p.click('[data-reg=traditional]');
  await p.screenshot({ path: '/tmp/shots3/1-trad-morning.png' });
  // Upload a Bible (USFM, two books) for traditional
  await p.click('#openDisplay'); await p.click('#openUpload');
  await p.setInputFiles('#upFiles', [{ name: 'psa.usfm', mimeType: 'text/plain', buffer: Buffer.from('\\id PSA\n\\c 144\n\\v 1 Ellerime harbi öğreten Rab mübarek olsun.\n\\v 2 O benim inayetim.\n\\c 145\n\\v 1 Ey Allahım, ey Kıral, seni yükseltirim.\n') }]);
  await p.waitForTimeout(400); console.log('upload:', await p.textContent('#upResult'));
  await p.check('input[name=upRole][value=traditional]'); await p.fill('#upName', 'Test 1941'); await p.click('#upSave'); await p.waitForTimeout(500);
  console.log('psalm text shown:', await p.locator('.verses').first().textContent().catch(() => 'none'));
  console.log('sources listed:', await p.locator('.sources li').count());
  // Find
  await p.keyboard.press('Control+f'); await p.keyboard.type('Rab'); await p.waitForTimeout(300);
  console.log('find:', await p.textContent('#findCount')); await p.keyboard.press('Enter');
  await p.screenshot({ path: '/tmp/shots3/2-find.png' });
  await p.keyboard.press('Escape');
  // Calendar
  await p.click('#openCalendar'); await p.waitForTimeout(300);
  console.log('cal ranks:', await p.locator('.cal__day.rank-major').count(), await p.locator('.cal__day.rank-minor').count(), await p.locator('.cal__day.rank-none').count());
  await p.screenshot({ path: '/tmp/shots3/3-cal-trad.png' });
  await p.keyboard.press('Escape'); await p.click('[data-reg=modern]'); await p.click('#openCalendar'); await p.waitForTimeout(300);
  console.log('cal ranks modern:', await p.locator('.cal__day.rank-major').count(), await p.locator('.cal__day.rank-minor').count());
  await p.screenshot({ path: '/tmp/shots3/4-cal-modern.png' });
  await p.click('.cal__day >> nth=26'); await p.waitForTimeout(300);
  console.log('after click:', await p.textContent('#dateBtn'), '|', await p.textContent('#dayTitle'), '|', await p.textContent('#dayComm'));
  // Edit mode
  await p.click('#openDisplay'); await p.click('#editToggle'); await p.waitForTimeout(300);
  const first = p.locator('#office p[data-k]').first(); const before = await first.textContent();
  await first.click(); await p.keyboard.press('End'); await p.keyboard.type(' (DEĞİŞTİ)'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  await p.click('#editDone'); await p.waitForTimeout(300);
  console.log('edited persists:', (await p.locator('#office p[data-k]').first().textContent()).endsWith('(DEĞİŞTİ)'), 'stored:', await p.evaluate(() => localStorage.getItem('gd3.overrides').length));
  // Settings: dark, red rubrics, larger
  await p.click('#openDisplay'); await p.click('[data-theme=dark]'); await p.click('[data-rubrics=red]'); await p.click('#sizeUp'); await p.click('#sizeUp');
  await p.screenshot({ path: '/tmp/shots3/5-settings-dark.png' });
  await p.keyboard.press('Escape'); await p.click('.office-tab[data-office=compline]');
  await p.screenshot({ path: '/tmp/shots3/6-modern-compline-dark.png' });
  // Copy selection works
  const sel = await p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('#office p')); getSelection().removeAllRanges(); getSelection().addRange(r); return getSelection().toString().length; });
  console.log('selectable chars:', sel, '| user-select:', await p.evaluate(() => getComputedStyle(document.querySelector('#office p')).userSelect));
  // Mobile
  await p.setViewportSize({ width: 390, height: 844 }); await p.click('[data-theme]', { trial: true }).catch(() => {});
  await p.evaluate(() => { localStorage.setItem('gd3.theme', '"sepia"'); localStorage.setItem('gd3.rubrics', '"black"'); }); await p.reload(); await p.waitForTimeout(500);
  await p.screenshot({ path: '/tmp/shots3/7-mobile.png' });
  console.log('errors:', errs);
  await b.close();
})();

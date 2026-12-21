import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright';
import { createEmailReport } from '../src/reports/email.report';
import { aggregateOverallResults } from '../src/utils/overall-results.utils';

test('versões têm estados próprios e a linha excluída não é copiada', async () => {
  const html = createEmailReport([{ position: 'COCO PT', testPlanPrit: 'PRIT-1',
    fixVersions: ['5.8', '5.6', '5.8'], reports: [] }], { testPlans: [], dashboards: [] },
    aggregateOverallResults([], [], []));
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'msedge' : undefined });
  try {
    const page = await browser.newPage();
    await page.route('http://status.test/**', route => route.fulfill({ contentType: 'text/html', body: html }));
    await page.goto('http://status.test/email.html');
    await page.evaluate(() => localStorage.setItem('t2d:global-status:v2:/email.html', JSON.stringify([{ position: 'COCO PT', installation: 'ok' }])));
    await page.reload();
    const rows = page.locator('[data-global-status-row]');
    assert.equal(await rows.count(), 2);
    assert.deepEqual(await rows.locator('[data-installation-version]').evaluateAll(nodes => nodes.map(node => (node as HTMLInputElement).value)), ['5.6', '5.8']);
    assert.equal(await rows.nth(1).locator('select').inputValue(), 'ok');
    await rows.nth(1).locator('select').selectOption('nok');
    await page.reload();
    assert.equal(await rows.nth(0).locator('select').inputValue(), 'ok');
    assert.equal(await rows.nth(1).locator('select').inputValue(), 'nok');
    await rows.nth(1).locator('[data-remove-status-row]').click();
    assert.equal(await rows.count(), 1);
    await page.evaluate(() => { document.execCommand = () => {
      const clipboardData = new DataTransfer();
      document.dispatchEvent(new ClipboardEvent('copy', { clipboardData, bubbles: true, cancelable: true }));
      (window as any).copied = clipboardData.getData('text/html'); return true;
    }; });
    await page.locator('#copy-email-button').click();
    const copied = await page.evaluate(() => new DOMParser().parseFromString((window as any).copied, 'text/html').querySelector('#global-status-table')!.outerHTML);
    assert.ok(copied.includes('5.6'));
    assert.ok(!copied.includes('5.8'));
    assert.ok(!copied.includes('data-remove-status-row'));
    assert.ok(!copied.includes('data-restore-global-status'));
    await page.locator('[data-restore-global-status]').click();
    assert.equal(await rows.count(), 2);
    assert.equal(await rows.nth(1).locator('select').inputValue(), 'nok');
    await page.reload();
    assert.equal(await rows.count(), 2);
  } finally { await browser.close(); }
});

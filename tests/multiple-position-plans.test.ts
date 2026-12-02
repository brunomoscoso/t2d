import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright';
import type { ExecutionData, PositionDefinition, TestType } from '../src/types/report.types';
import { resolvePositions, getConfiguredExecutions } from '../src/utils/position.utils';
import { groupReportsByPosition, splitPositionByPlan } from '../src/utils/groupReports.utils';
import { getConfiguredReleaseLinks } from '../src/utils/release-links.utils';
import { aggregateOverallResults } from '../src/utils/overall-results.utils';
import {
  definitionsFromReports,
  validatePreviousPositions,
  mergePositionReports,
} from '../src/services/partial-report.service';
import { createEmailReport } from '../src/reports/email.report';
import { createHtmlReport } from '../src/reports/html.report';
import { createTxtReport } from '../src/reports/txt.report';

const executions = (...smoke: string[]): Record<TestType, string[]> => ({
  smoke,
  regression: [],
  certification: [],
  defectFixing: [],
});
function fixture() {
  const configured: PositionDefinition[] = [
    {
      name: 'OPT PT',
      testPlanPrits: ['100', '200', '300'],
      planExecutions: [
        { prit: '100', executions: executions('1') },
        { prit: '200', executions: executions('2') },
        { prit: '300', executions: executions('3') },
      ],
    },
  ];
  const data: ExecutionData[] = [1, 2, 3].map((id) => ({
    prit: `PRIT-${id}`,
    title: `Smoke ${id}`,
    mainStatus: 'DONE',
    fixVersions: [`v${id}.0 <QA>`],
    totalTests: id,
    executionStatuses: [{ status: 'PASS', quantidade: id }],
    issueLinks: [],
  }));
  return { configured: resolvePositions(configured), data };
}

test('três planos preservam versões, totais, links e atualização parcial por posição', () => {
  const { configured, data } = fixture();
  const positions = groupReportsByPosition(data, configured);
  const links = getConfiguredReleaseLinks(configured);
  const overall = aggregateOverallResults(positions, links.testPlans, configured);
  assert.equal(positions.length, 1);
  assert.deepEqual(
    links.testPlans.map((plan) => plan.prit),
    ['PRIT-100', 'PRIT-200', 'PRIT-300'],
  );
  assert.deepEqual(
    overall.plans.map((plan) => plan.types[0].total),
    [1, 2, 3],
  );
  assert.deepEqual(
    overall.plans.map((plan) => plan.label),
    ['OPT PT — v1.0 <QA>', 'OPT PT — v2.0 <QA>', 'OPT PT — v3.0 <QA>'],
  );
  assert.equal(new Set(overall.plans.map((plan) => plan.key)).size, 3);
  assert.deepEqual(
    splitPositionByPlan(positions[0]).map((plan) => plan.reports.map((report) => report.prit)),
    [['PRIT-1'], ['PRIT-2'], ['PRIT-3']],
  );
  assert.deepEqual(
    getConfiguredExecutions(definitionsFromReports(positions)),
    getConfiguredExecutions(configured),
  );
  validatePreviousPositions(positions, configured, 'outro');
  const changed = structuredClone(configured);
  changed[0].testPlanPrits!.push('PRIT-400');
  assert.throws(() => validatePreviousPositions(positions, changed, 'outro'), /mudou/);
  assert.deepEqual(mergePositionReports(positions, positions, configured), positions);
  for (const html of [
    createEmailReport(positions, links, overall),
    createHtmlReport(positions, links, overall),
  ]) {
    assert.ok(html.includes('OPT PT — v2.0 &lt;QA&gt;'));
    assert.equal((html.match(/class="position-block"/g) ?? []).length, 1);
  }
  assert.ok(createTxtReport(positions).includes('Test Plan: PRIT-300'));
});

test('execução partilhada é recolhida uma vez e falha de um plano não invalida os restantes', () => {
  const { configured, data } = fixture();
  configured[0].planExecutions![1].executions.smoke.push('PRIT-1');
  assert.equal(getConfiguredExecutions(configured).length, 3);
  configured[0].planExecutions![2].executions = executions();
  configured[0].planExecutions![2].extractionWarnings = ['Falha de descoberta'];
  const positions = groupReportsByPosition(data.slice(0, 2), configured);
  positions[0].extractionWarnings = ['Falha de descoberta'];
  const overall = aggregateOverallResults(positions, [], configured);
  assert.deepEqual(
    overall.plans.map((plan) => plan.types[0].available),
    [true, true, false],
  );
  assert.deepEqual(
    overall.plans.slice(0, 2).map((plan) => plan.types[0].total),
    [1, 3],
  );
  assert.throws(
    () => resolvePositions([{ name: 'OPT PT', testPlanPrits: ['100', 'PRIT-100'] }]),
    /repetido/,
  );
  assert.throws(
    () => resolvePositions([{ name: 'OPT PT', testPlanPrit: '100', testPlanPrits: ['200'] }]),
    /não ambos/,
  );
});

test('seleção, remoção individual e cópia mantêm as três versões no mesmo posto', async () => {
  const { configured, data } = fixture();
  const positions = groupReportsByPosition(data, configured);
  const overall = aggregateOverallResults(positions, [], configured);
  const browser = await chromium.launch({
    channel: process.platform === 'win32' ? 'msedge' : undefined,
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await page.route('http://plans.test/**', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: createEmailReport(positions, undefined, overall),
      }),
    );
    await page.goto('http://plans.test/email.html');
    assert.equal(await page.locator('[data-overall-position]:visible').count(), 3);
    await page.locator('[data-remove-overall]').nth(1).click();
    assert.equal(await page.locator('[data-overall-position]:visible').count(), 2);
    await page.reload();
    assert.equal(await page.locator('[data-overall-position]:visible').count(), 2);
    await page.locator('[data-restore-overall]').click();
    await page.locator('[data-position-toggle]').uncheck();
    assert.equal(await page.locator('[data-overall-position]:visible').count(), 0);
    await page.locator('[data-position-toggle]').check();
    assert.equal(await page.locator('[data-overall-position]:visible').count(), 3);
    await page.evaluate(() => {
      document.execCommand = () => {
        const clipboardData = new DataTransfer();
        document.dispatchEvent(
          new ClipboardEvent('copy', { clipboardData, bubbles: true, cancelable: true }),
        );
        (window as any).copied = clipboardData.getData('text/html');
        return true;
      };
    });
    await page.locator('#copy-email-button').click();
    const copied = await page.evaluate(() => (window as any).copied as string);
    for (const id of [1, 2, 3]) assert.ok(copied.includes(`OPT PT — v${id}.0 &lt;QA&gt;`));
  } finally {
    await browser.close();
  }
});

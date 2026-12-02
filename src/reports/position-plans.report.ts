import type { PositionReport, Report } from '../types/report.types';
import { groupReportsByTestType, splitPositionByPlan } from '../utils/groupReports.utils';
import { escapeHtml } from '../utils/html.utils';
import { TEST_TYPE_LABELS } from '../config/test-types.config';
import { JIRA_URL } from '../config/jira.config';

export function createPositionExecutions(
  position: PositionReport,
  render: (report: Report) => string,
): string {
  return splitPositionByPlan(position)
    .map((plan) => {
      const heading = position.testPlanPrits?.length
        ? `<h3 style="font-size:15px;color:#142e57;">${escapeHtml(position.position)} — ${escapeHtml(plan.fixVersions?.join(', ') || 'Versão não informada')} — <a href="${escapeHtml(JIRA_URL.replace(/\/+$/, '') + '/browse/' + plan.testPlanPrit)}">${escapeHtml(plan.testPlanPrit)}</a></h3>`
        : '';
      const content = groupReportsByTestType(plan)
        .filter((group) => group.reports.length)
        .map(
          (group) =>
            `<h3 style="font-size:14px;color:#142e57;">${escapeHtml(TEST_TYPE_LABELS[group.testType])}</h3>${group.reports.map(render).join('')}`,
        )
        .join('');
      return heading + (content || '<p>Sem execuções recolhidas para este Test Plan.</p>');
    })
    .join('');
}

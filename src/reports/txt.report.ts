import { PositionReport } from '../types/report.types';
import { JIRA_URL } from '../config/jira.config';
import { TEST_TYPE_LABELS } from '../config/test-types.config';
import { extractionWarningLines } from './extraction-warnings.report';
import { splitPositionByPlan } from '../utils/groupReports.utils';

export function createTxtReport(
  positions: PositionReport[],
  extractionWarnings: string[] = [],
): string {
  const warnings = extractionWarningLines(positions, extractionWarnings);
  let txt = warnings.length
    ? `RELATÓRIO PARCIAL — DADOS NÃO EXTRAÍDOS OU NÃO CONFIRMADOS\n${warnings.join('\n')}\n\n`
    : '';

  for (const position of positions.flatMap(splitPositionByPlan)) {
    txt += '==================================================\n';

    txt += `${position.position}${position.fixVersions?.length ? ' — ' + position.fixVersions.join(', ') : ''}\n`;
    if (!position.testPlans)
      txt += `Test Plan: ${position.testPlanPrit ? `${position.testPlanPrit} — ${JIRA_URL}/browse/${position.testPlanPrit}` : 'Não informado'}\n`;

    txt += '==================================================\n\n';

    let currentType = '';
    for (const report of position.reports) {
      if (currentType !== report.testType) {
        currentType = report.testType;
        txt += `\n${position.testPlans ? 'País' : 'Grupo de Testes'}: ${TEST_TYPE_LABELS[report.testType]}\n\n`;
      }
      txt += `--------------------------------------------------\n`;

      txt += `${report.prit}\n`;

      txt += `${report.title}\n`;
      txt += `Status: ${report.mainStatus}\n`;
      txt += `--------------------------------------------------\n`;

      txt += `Total Tests: ${report.totalTests ?? '-'}\n\n`;

      txt += 'Execution Status:\n';

      for (const item of report.executionStatuses) {
        txt += `${item.status}: ${item.quantidade}\n`;
      }

      txt += '\nIssue Links:\n';

      const relations = [...new Set(report.issueLinks.map((issue) => issue.relation))];

      for (const relation of relations) {
        txt += `\n${relation}\n`;

        const issues = report.issueLinks.filter((issue) => issue.relation === relation);

        for (const issue of issues) {
          txt += `${issue.prit} | ${issue.titulo} | ${issue.status}\n`;
        }
      }

      txt += '\n\n';
    }
  }

  return txt;
}

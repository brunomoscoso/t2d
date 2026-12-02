import { POSITIONS } from '../config/positions.config';
import { TEST_TYPES } from '../config/test-types.config';
import type {
  ExecutionData,
  PositionDefinition,
  PositionReport,
  Report,
} from '../types/report.types';
import { getConfiguredExecutions, resolvePositions } from './position.utils';
import { normalizePrit } from './prit.utils';

// Atualiza a nomenclatura nos relatórios; a associação continua a vir de POSITIONS.
function currentPositionNames(text: string): string {
  return text.replace(/\bPontes\b/gi, 'Reseller');
}

export function groupReportsByPosition(
  reports: ExecutionData[],
  configured: PositionDefinition[] = POSITIONS,
): PositionReport[] {
  const positions = resolvePositions(configured);
  const assignments = new Map(getConfiguredExecutions(positions).map((item) => [item.prit, item]));
  const collected = new Map<string, Report>();
  for (const report of reports) {
    const prit = normalizePrit(report.prit);
    const assignment = assignments.get(prit);
    if (!assignment) throw new Error(`${prit}: execução coletada sem posição/tipo configurados.`);
    if (collected.has(prit)) throw new Error(`${prit}: execução repetida nos dados coletados.`);
    collected.set(prit, {
      ...report,
      ...assignment,
      title: currentPositionNames(report.title),
      issueLinks: report.issueLinks.map((issue) => ({
        ...issue,
        titulo: currentPositionNames(issue.titulo),
      })),
    });
  }
  return positions.map((position) => {
    const positionReports = getConfiguredExecutions([position]).flatMap(({ prit }) => {
      const report = collected.get(prit);
      return report ? [report] : [];
    });
    const hasExtractedFixVersions = positionReports.some(
      (report) => report.fixVersions !== undefined,
    );
    return {
      position: position.name,
      testPlanPrit: position.testPlanPrit,
      ...(position.testPlanPrits ? { testPlanPrits: position.testPlanPrits } : {}),
      ...(position.planExecutions ? { planExecutions: position.planExecutions } : {}),
      ...(position.testPlans ? { testPlans: position.testPlans } : {}),
      ...(hasExtractedFixVersions
        ? {
            fixVersions: [
              ...new Set(positionReports.flatMap((report) => report.fixVersions ?? [])),
            ],
          }
        : {}),
      reports: positionReports,
    };
  });
}

export function groupReportsByTestType(position: PositionReport) {
  const groups = position.testPlans ? (['portugal', 'espanha'] as const) : TEST_TYPES;
  return groups.map((testType) => ({
    testType,
    reports: position.reports.filter((report) => report.testType === testType),
  }));
}

// Mantém cada execução no seu plano; uma execução partilhada aparece em cada plano
// ao qual pertence, mas permanece única nos dados da posição.
export function splitPositionByPlan(position: PositionReport): PositionReport[] {
  if (!position.testPlanPrits?.length) return [position];
  return position.testPlanPrits.map((prit) => {
    const plan = position.planExecutions?.find((item) => item.prit === prit);
    const keys = new Set(Object.values(plan?.executions ?? {}).flat());
    const reports = position.reports.filter((report) => keys.has(report.prit));
    return {
      ...position,
      testPlanPrit: prit,
      testPlanPrits: undefined,
      planExecutions: undefined,
      reports,
      fixVersions: [...new Set(reports.flatMap((report) => report.fixVersions ?? []))],
      extractionWarnings: plan?.extractionWarnings,
    };
  });
}

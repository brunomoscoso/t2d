import type { PositionDefinition } from '../types/report.types';
// Adicione os IDs dos dashboards que devem aparecer no relatório.
export const DASHBOARD_PAGE_IDS: string[] = ['24360', '24701'];

export const POSITIONS: PositionDefinition[] = [
  // Edite apenas os PRITs dentro de cada lista; não é necessário mudar o campo.
  // Sem plano: [] | Um plano: ['PRIT-1234'] | Vários: ['PRIT-1234', 'PRIT-5678'].
  // Cada plano será apresentado separadamente, com as versões extraídas.
  {
    name: 'COCO PT',
    testPlanPrits: ['PRIT-8419'],
  },
  {
    name: 'COCO SP',
    testPlanPrits: ['PRIT-8424'],
  },
  {
    name: 'OPT PT',
    testPlanPrits: ['PRIT-8687', 'PRIT-8776'],
  },
  {
    name: 'OPT SP',
    testPlanPrits: [],
  },
  {
    name: 'Tangerina',
    testPlanPrits: ['PRIT-8428'],
  },
  {
    name: 'Olivais',
    testPlanPrits: ['PRIT-8645'],
  },
  {
    name: 'Badajoz',
    testPlanPrits: ['PRIT-8642'],
  },
  {
    name: 'Reseller',
    testPlanPrits: ['PRIT-8437'],
  },
  {
    name: 'Las Rosas',
    testPlanPrits: ['PRIT-8644'],
  },
  {
    name: 'Cyber SP',
    testPlanPrits: [],
  },
  {
    name: 'Cyber PT',
    testPlanPrits: [],
  },
  {
    name: 'Marinas',
    testPlanPrits: ['PRIT-8433'],
  },
  {
    name: 'Arco do Cego',
    testPlanPrits: ['PRIT-8646'],
  },
  {
    name: 'VMPOS - ALGRAGIDE',
    testPlanPrits: [],
  },
  {
    name: 'VMPOS - OEIRAS',
    testPlanPrits: [],
  },
  {
    name: 'Automação',
    testPlans: {
      portugal: 'PRIT-5525',
      espanha: 'PRIT-5573',
    },
  },
];

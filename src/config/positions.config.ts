import type { PositionDefinition } from '../types/report.types';

export const DASHBOARD_PAGE_IDS: string[] = ['25104'];

export const POSITIONS: PositionDefinition[] = [
  {
    name: 'COCO PT',
    testPlanPrits: ['PRIT-8945', 'PRIT-8752'],
  },
  {
    name: 'COCO SP',
    testPlanPrits: ['PRIT-8948', 'PRIT-8756'],
  },
  {
    name: 'OPT PT',
    testPlanPrits: ['PRIT-8849'],
  },
  {
    name: 'OPT SP',
    testPlanPrits: [],
  },
  {
    name: 'Tangerina',
    testPlanPrits: ['PRIT-8946', 'PRIT-8753'],
  },
  {
    name: 'Olivais',
    testPlanPrits: [],
  },
  {
    name: 'Badajoz',
    testPlanPrits: [],
  },
  {
    name: 'Reseller',
    testPlanPrits: ['PRIT-8949', 'PRIT-8757'],
  },
  {
    name: 'Las Rosas',
    testPlanPrits: [],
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
    testPlanPrits: ['PRIT-8754'],
  },
  {
    name: 'Arco do Cego',
    testPlanPrits: [],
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
      portugal: '',
      espanha: '',
    },
  },
];
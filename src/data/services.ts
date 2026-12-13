// The 18 services (DESIGN_PROMPTS Appendix C) and where each links today.
// Individual service pages do not exist yet (Prompt 3 / brief Phase 1), so each service links to the
// matching accordion on the Solutions page. Names live in src/i18n (services.names, same order).
import type { RouteKey } from '../i18n/routes';

export type Group = 'capture' | 'run' | 'industry';
/** Accordion ids on the Solutions page, in the order of each group's items in i18n `solutions.groups`. */
export const SOLUTION_IDS: Record<Group, string[]> = {
  capture: ['voice-agents', 'whatsapp', 'lead-capture'],
  run: ['crm', 'business-systems', 'websites-apps'],
  industry: ['industry-agents'],
};

export const SERVICES: { n: number; group: Group; target: string; page: RouteKey }[] = [
  { n: 1, group: 'run', target: 'websites-apps', page: 'solutions' },
  { n: 2, group: 'run', target: 'websites-apps', page: 'solutions' },
  { n: 3, group: 'run', target: 'business-systems', page: 'solutions' },
  { n: 4, group: 'run', target: 'business-systems', page: 'solutions' },
  { n: 5, group: 'run', target: 'crm', page: 'solutions' },
  { n: 6, group: 'capture', target: 'voice-agents', page: 'solutions' },
  { n: 7, group: 'capture', target: 'lead-capture', page: 'solutions' },
  { n: 8, group: 'capture', target: 'whatsapp', page: 'solutions' },
  { n: 9, group: 'capture', target: 'whatsapp', page: 'solutions' },
  { n: 10, group: 'capture', target: 'whatsapp', page: 'solutions' },
  { n: 11, group: 'capture', target: 'lead-capture', page: 'solutions' },
  { n: 12, group: 'capture', target: 'lead-capture', page: 'solutions' },
  { n: 13, group: 'industry', target: 'industry-agents', page: 'solutions' },
  { n: 14, group: 'industry', target: 'industry-agents', page: 'solutions' },
  { n: 15, group: 'industry', target: 'industry-agents', page: 'solutions' },
  { n: 16, group: 'industry', target: 'industry-agents', page: 'solutions' },
  { n: 17, group: 'industry', target: 'industry-agents', page: 'solutions' },
  { n: 18, group: 'industry', target: 'industry-agents', page: 'solutions' },
];
/** Menu order: Capture, Run, Industry (spec). */
export const GROUP_ORDER: Group[] = ['capture', 'run', 'industry'];

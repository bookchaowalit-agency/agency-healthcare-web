import type { FlowSpec, FlowStep } from '@bookchaowalit/ui-flow-diagram';
import { pseoService } from '@/lib/pseo';

// The service workflow as a moving diagram. The captions are the pSEO workflow steps, so both pages stay in sync.
const names = ['Use case', 'Questions', 'Handoff map', 'Backlog'];

export const serviceFlow: FlowSpec = {
  nodes: names.map((name, index) => ({ id: `step-${index}`, name, col: index, row: 0 })),
  steps: pseoService.workflow.map((text, index): FlowStep =>
    index === 0
      ? { edges: [], nodes: ['step-0'], text }
      : { edges: [[`step-${index - 1}`, `step-${index}`]], text },
  ),
};

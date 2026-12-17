import type { ProjectEvaluation } from '../domain/evm/evaluate-project.js';
import type { Project } from '../domain/project.js';

/** Descriptive data of a project plus its evaluation, as plain data. */
export interface EvaluatedProject {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  evaluation: ProjectEvaluation;
}

export function evaluateAt(project: Project, cutoff: Date): EvaluatedProject {
  return {
    id: project.id,
    name: project.name,
    startDate: project.startDate,
    endDate: project.endDate,
    evaluation: project.evaluate(cutoff),
  };
}

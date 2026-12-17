const PERFORMANCE_THRESHOLD = 1;

export type CostInterpretation =
  'UNDER_BUDGET' | 'ON_BUDGET' | 'OVER_BUDGET' | 'NOT_AVAILABLE';

export type ScheduleInterpretation =
  'AHEAD' | 'ON_SCHEDULE' | 'BEHIND' | 'NOT_AVAILABLE';

interface IndexLabels<Label> {
  above: Label;
  equal: Label;
  below: Label;
  notAvailable: Label;
}

const COST_LABELS: IndexLabels<CostInterpretation> = {
  above: 'UNDER_BUDGET',
  equal: 'ON_BUDGET',
  below: 'OVER_BUDGET',
  notAvailable: 'NOT_AVAILABLE',
};

const SCHEDULE_LABELS: IndexLabels<ScheduleInterpretation> = {
  above: 'AHEAD',
  equal: 'ON_SCHEDULE',
  below: 'BEHIND',
  notAvailable: 'NOT_AVAILABLE',
};

export function interpretCost(cpi: number | null): CostInterpretation {
  return interpretIndex(cpi, COST_LABELS);
}

export function interpretSchedule(spi: number | null): ScheduleInterpretation {
  return interpretIndex(spi, SCHEDULE_LABELS);
}

function interpretIndex<Label>(
  index: number | null,
  labels: IndexLabels<Label>,
): Label {
  if (index === null) {
    return labels.notAvailable;
  }
  if (index > PERFORMANCE_THRESHOLD) {
    return labels.above;
  }
  if (index === PERFORMANCE_THRESHOLD) {
    return labels.equal;
  }

  return labels.below;
}

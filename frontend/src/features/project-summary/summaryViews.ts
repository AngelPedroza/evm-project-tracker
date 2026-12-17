import type { ComponentType } from 'react';

import type { ProjectDetail } from '@/shared/api/types';

import { ByActivityView } from './by-activity/ByActivityView';
import { OverTimeView } from './over-time/OverTimeView';
import { ActivitiesTableView } from './table/ActivitiesTableView';

/** Every view of the summary receives the same props, so the screen can swap them. */
export type SummaryViewProps = {
  project: ProjectDetail;
};

type SummaryView = {
  key: string;
  label: string;
  Component: ComponentType<SummaryViewProps>;
};

/** The views of the summary, in the order the selector shows them. A new view is one more entry. */
export const SUMMARY_VIEWS: readonly SummaryView[] = [
  { key: 'over-time', label: 'En el tiempo', Component: OverTimeView },
  { key: 'by-activity', label: 'Por actividad', Component: ByActivityView },
  { key: 'table', label: 'Tabla', Component: ActivitiesTableView },
];

const DEFAULT_SUMMARY_VIEW = SUMMARY_VIEWS[0];

export const DEFAULT_SUMMARY_VIEW_KEY = DEFAULT_SUMMARY_VIEW.key;

export function findSummaryView(key: string): SummaryView {
  return SUMMARY_VIEWS.find((view) => view.key === key) ?? DEFAULT_SUMMARY_VIEW;
}

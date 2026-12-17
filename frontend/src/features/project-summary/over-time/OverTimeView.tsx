import { ViewPlaceholder } from '../components/ViewPlaceholder';

const VIEW_LABEL = 'Avance acumulado como porcentaje del presupuesto';
/** The design's line chart: a 326 × 196 drawing at the 358 px content width of a 390 px phone. */
const VIEW_HEIGHT = 215;

/**
 * "En el tiempo" view. It is registered in `summaryViews.ts`, which gives it
 * `SummaryViewProps`; this placeholder does not draw the chart yet.
 */
export function OverTimeView() {
  return <ViewPlaceholder label={VIEW_LABEL} height={VIEW_HEIGHT} />;
}

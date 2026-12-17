import { ViewPlaceholder } from '../components/ViewPlaceholder';

const VIEW_LABEL = 'Barras apiladas por actividad';
/** The design's stacked bars (165 px) plus a 12 px gap and two lines of the numbered activity list (38 px). */
const VIEW_HEIGHT = 215;

/**
 * "Por actividad" view. It is registered in `summaryViews.ts`, which gives it
 * `SummaryViewProps`; this placeholder does not draw the bars yet.
 */
export function ByActivityView() {
  return <ViewPlaceholder label={VIEW_LABEL} height={VIEW_HEIGHT} />;
}

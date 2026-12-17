import { ViewPlaceholder } from '../components/ViewPlaceholder';

const VIEW_LABEL = 'Indicadores por actividad y del proyecto';
/**
 * The design's table with four activities: column groups selector (36 px), an
 * 8 px gap, the header (24 px) and five 32 px rows, the last one "Proyecto".
 */
const VIEW_HEIGHT = 228;

/**
 * "Tabla" view. It is registered in `summaryViews.ts`, which gives it
 * `SummaryViewProps`; this placeholder does not draw the table yet.
 */
export function ActivitiesTableView() {
  return <ViewPlaceholder label={VIEW_LABEL} height={VIEW_HEIGHT} />;
}

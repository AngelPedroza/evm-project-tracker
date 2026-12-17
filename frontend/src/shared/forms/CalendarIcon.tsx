import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 20;
const ICON_VIEW_BOX = '0 0 20 20';
const ICON_STROKE_WIDTH = 1.6;
const ICON_NO_FILL = 'none';
/** A rounded page with a top band and two rings, the design's calendar icon. */
const CALENDAR_ICON_PATH =
  'M5 4.5h10a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2zM3 8.5h14M7 2.5v4M13 2.5v4';

/** The icon at the right of a date field. */
export function CalendarIcon() {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={ICON_VIEW_BOX}
      fill={ICON_NO_FILL}
      stroke={colors.textSecondary}
      strokeWidth={ICON_STROKE_WIDTH}
    >
      <Path d={CALENDAR_ICON_PATH} />
    </Svg>
  );
}

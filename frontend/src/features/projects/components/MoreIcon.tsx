import Svg, { Circle } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 24;
const VIEW_BOX = '0 0 24 24';
const DOT_RADIUS = 2;
const DOT_CENTER_X = 12;
const TOP_DOT_CENTER_Y = 5;
const MIDDLE_DOT_CENTER_Y = 12;
const BOTTOM_DOT_CENTER_Y = 19;
/** Three dots, one above the other. */
const DOT_CENTERS_Y = [TOP_DOT_CENTER_Y, MIDDLE_DOT_CENTER_Y, BOTTOM_DOT_CENTER_Y];

export function MoreIcon() {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={VIEW_BOX}
      fill={colors.text}
      accessible={false}
    >
      {DOT_CENTERS_Y.map((centerY) => (
        <Circle key={centerY} cx={DOT_CENTER_X} cy={centerY} r={DOT_RADIUS} />
      ))}
    </Svg>
  );
}

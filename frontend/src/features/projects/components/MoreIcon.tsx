import Svg, { Circle } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 24;
const VIEW_BOX = '0 0 24 24';
const DOT_RADIUS = 2;
const DOT_CENTER_X = 12;
/** Three dots, one above the other. */
const DOT_CENTERS_Y = [5, 12, 19];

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

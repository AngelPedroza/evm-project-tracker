import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 24;
const VIEW_BOX = '0 0 24 24';
const STROKE_WIDTH = 2;
const ARROW_PATH = 'M20 12H5M11 5l-7 7 7 7';

export function BackIcon() {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={VIEW_BOX}
      fill="none"
      stroke={colors.text}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessible={false}
    >
      <Path d={ARROW_PATH} />
    </Svg>
  );
}

import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 24;
const VIEW_BOX = '0 0 24 24';
const STROKE_WIDTH = 2;
const CLOSE_PATH = 'M6 6l12 12M18 6L6 18';

export function CloseIcon() {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={VIEW_BOX}
      fill="none"
      stroke={colors.text}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      accessible={false}
    >
      <Path d={CLOSE_PATH} />
    </Svg>
  );
}

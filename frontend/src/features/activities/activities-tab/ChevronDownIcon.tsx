import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 20;
const VIEW_BOX = '0 0 20 20';
const STROKE_WIDTH = 2;
const CHEVRON_PATH = 'M5 8l5 5 5-5';

export function ChevronDownIcon() {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={VIEW_BOX}
      fill="none"
      stroke={colors.textSecondary}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessible={false}
    >
      <Path d={CHEVRON_PATH} />
    </Svg>
  );
}

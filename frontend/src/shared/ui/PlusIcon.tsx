import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

const ICON_SIZE = 20;
const VIEW_BOX = '0 0 20 20';
const STROKE_WIDTH = 2;
const PLUS_PATH = 'M10 3v14M3 10h14';

type PlusIconProps = {
  /** The color of the label next to it, for example grey while its button is disabled. */
  color?: string;
};

export function PlusIcon({ color = colors.text }: PlusIconProps) {
  return (
    <Svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox={VIEW_BOX}
      fill="none"
      stroke={color}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      accessible={false}
    >
      <Path d={PLUS_PATH} />
    </Svg>
  );
}

import Svg, { Circle, Path } from 'react-native-svg';

const ICON_SIZE = 16;
const VIEW_BOX = '0 0 16 16';
const STROKE_WIDTH = 1.6;
const FACE_CENTER = 8;
const FACE_RADIUS = 6.2;
const HANDS_PATH = 'M8 4.6V8l2.3 1.5';

type ClockIconProps = {
  color: string;
};

export function ClockIcon({ color }: ClockIconProps) {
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
      <Circle cx={FACE_CENTER} cy={FACE_CENTER} r={FACE_RADIUS} />
      <Path d={HANDS_PATH} />
    </Svg>
  );
}

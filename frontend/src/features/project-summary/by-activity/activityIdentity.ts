import { colors } from '@/shared/theme/colors';

export type ActivityColor = {
  /** Fill of the activity's segments and of its swatch in the list. */
  fill: string;
  /** Ink of the activity number printed inside a segment of this fill. */
  ink: string;
};

/**
 * The categorical slots of the `dataviz` reference palette (light mode), in its
 * fixed order. Checked with the skill's `validate_palette.js` against the white
 * surface: no check fails; orange, aqua, yellow and magenta sit below 3:1, so
 * the numbers inside the segments, the numbered list and the "Tabla" view carry
 * the values too. The ink inside each fill is white, except on yellow.
 */
const ACTIVITY_COLORS: readonly ActivityColor[] = [
  { fill: '#257de0', ink: colors.textOnInverse },
  { fill: '#f47230', ink: colors.textOnInverse },
  { fill: '#00b894', ink: colors.textOnInverse },
  { fill: '#f2a600', ink: colors.text },
  { fill: '#ee7fac', ink: colors.textOnInverse },
  { fill: '#008a17', ink: colors.textOnInverse },
  { fill: '#6a4ce2', ink: colors.textOnInverse },
  { fill: '#ec4647', ink: colors.textOnInverse },
];

/**
 * Activities past the last slot share one neutral fill (the palette's secondary
 * ink): a ninth hue is never generated. Their number still tells them apart.
 */
const OTHER_ACTIVITY_COLOR: ActivityColor = { fill: '#666666', ink: colors.textOnInverse };

const FIRST_ACTIVITY_NUMBER = 1;

/** Activities are numbered from 1, in the order the API returns them. */
export function activityNumber(position: number): number {
  return position + FIRST_ACTIVITY_NUMBER;
}

/** The colour follows the activity's position, so it is the same in the three bars and the list. */
export function activityColor(position: number): ActivityColor {
  return ACTIVITY_COLORS[position] ?? OTHER_ACTIVITY_COLOR;
}

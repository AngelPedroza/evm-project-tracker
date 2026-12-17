const FONT_WEIGHT_REGULAR = '400';
const FONT_WEIGHT_MEDIUM = '500';
const FONT_WEIGHT_SEMIBOLD = '600';

export const typography = {
  screenTitle: { fontSize: 24, lineHeight: 32, fontWeight: FONT_WEIGHT_SEMIBOLD },
  stateTitle: { fontSize: 24, lineHeight: 30, fontWeight: FONT_WEIGHT_SEMIBOLD },
  barTitle: { fontSize: 20, lineHeight: 28, fontWeight: FONT_WEIGHT_SEMIBOLD },
  stepTitle: { fontSize: 22, lineHeight: 28, fontWeight: FONT_WEIGHT_SEMIBOLD },
  sectionTitle: { fontSize: 18, lineHeight: 24, fontWeight: FONT_WEIGHT_SEMIBOLD },
  number: { fontSize: 28, lineHeight: 32, fontWeight: FONT_WEIGHT_SEMIBOLD },
  numberSmall: { fontSize: 20, lineHeight: 26, fontWeight: FONT_WEIGHT_SEMIBOLD },
  body: { fontSize: 16, lineHeight: 24, fontWeight: FONT_WEIGHT_REGULAR },
  secondary: { fontSize: 14, lineHeight: 20, fontWeight: FONT_WEIGHT_REGULAR },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: FONT_WEIGHT_REGULAR },
  status: { fontSize: 13, lineHeight: 18, fontWeight: FONT_WEIGHT_MEDIUM },
  button: { fontSize: 15, lineHeight: 20, fontWeight: FONT_WEIGHT_MEDIUM },
  textButton: { fontSize: 14, lineHeight: 20, fontWeight: FONT_WEIGHT_MEDIUM },
  fieldLabel: { fontSize: 14, lineHeight: 20, fontWeight: FONT_WEIGHT_MEDIUM },
  fieldError: { fontSize: 13, lineHeight: 18, fontWeight: FONT_WEIGHT_REGULAR },
  calendarDate: { fontSize: 26, lineHeight: 32, fontWeight: FONT_WEIGHT_SEMIBOLD },
} as const;

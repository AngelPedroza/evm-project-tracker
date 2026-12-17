import { LocaleConfig } from 'react-native-calendars';

import {
  MONTH_ABBREVIATIONS,
  MONTH_NAMES,
  WEEKDAY_ABBREVIATIONS,
  WEEKDAY_NAMES,
} from '@/shared/format/spanishDateNames';

const SPANISH_LOCALE = 'es';

export const TODAY_LABEL = 'Hoy';

/**
 * Spanish names for the texts `react-native-calendars` writes by itself, such as the month it
 * announces to screen readers. Runs once, the first time this module is imported.
 */
LocaleConfig.locales[SPANISH_LOCALE] = {
  monthNames: MONTH_NAMES,
  monthNamesShort: MONTH_ABBREVIATIONS,
  dayNames: WEEKDAY_NAMES,
  dayNamesShort: WEEKDAY_ABBREVIATIONS,
  today: TODAY_LABEL,
};
LocaleConfig.defaultLocale = SPANISH_LOCALE;

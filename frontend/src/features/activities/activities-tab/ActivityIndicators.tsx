import { StyleSheet, View } from 'react-native';

import type { Metrics, Status } from '@/shared/api/types';
import { formatMoney } from '@/shared/format/formatMoney';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';

import { FigureCell } from './FigureCell';
import { IndexGauge } from './IndexGauge';

const COST_TITLE = 'Costo';
const SCHEDULE_TITLE = 'Cronograma';
const CPI_CODE = 'CPI';
const SPI_CODE = 'SPI';
const EAC_LABEL = 'EAC';
const VAC_LABEL = 'VAC';
const CV_LABEL = 'CV';
const SV_LABEL = 'SV';
const SIGNED = { showPositiveSign: true } as const;
const SECTION_RULE_WIDTH = 1;

type ActivityIndicatorsProps = {
  metrics: Pick<Metrics, 'cpi' | 'spi' | 'eac' | 'vac' | 'cv' | 'sv'>;
  status: Status;
};

function isNegative(value: number | null): boolean {
  return value !== null && value < 0;
}

/** CPI and SPI with their gauges, then EAC, VAC, CV and SV, as the API returns them. */
export function ActivityIndicators({ metrics, status }: ActivityIndicatorsProps) {
  return (
    <>
      <View style={[styles.section, styles.indexes]}>
        <IndexGauge title={COST_TITLE} code={CPI_CODE} value={metrics.cpi} status={status.cost} />
        <IndexGauge
          title={SCHEDULE_TITLE}
          code={SPI_CODE}
          value={metrics.spi}
          status={status.schedule}
        />
      </View>
      <View style={[styles.section, styles.variances]}>
        <FigureCell label={EAC_LABEL} value={formatMoney(metrics.eac)} />
        <FigureCell
          label={VAC_LABEL}
          value={formatMoney(metrics.vac, SIGNED)}
          isNegative={isNegative(metrics.vac)}
        />
        <FigureCell
          label={CV_LABEL}
          value={formatMoney(metrics.cv, SIGNED)}
          isNegative={isNegative(metrics.cv)}
        />
        <FigureCell
          label={SV_LABEL}
          value={formatMoney(metrics.sv, SIGNED)}
          isNegative={isNegative(metrics.sv)}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    flexDirection: 'row',
    paddingTop: spacing.lg,
    borderTopWidth: SECTION_RULE_WIDTH,
    borderTopColor: colors.border,
  },
  indexes: {
    gap: spacing.lg,
  },
  variances: {
    gap: spacing.md,
  },
});

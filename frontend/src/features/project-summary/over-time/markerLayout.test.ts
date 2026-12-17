import { clampToAxis, layoutMarkerLabels, plotY } from './markerLayout';
import type { LabelArea, MarkerLabelRequest } from './markerLayout';

/** A plot 100 px high, so a marker at p % sits 100 − p px from the top. */
const PLOT_HEIGHT = 100;

/** The contract's example project: PV 35,83 %, EV 25 % and AC 34,58 % of the BAC. */
const requests: MarkerLabelRequest[] = [
  { key: 'pv', markerY: plotY(35.83, PLOT_HEIGHT), preferredSide: 'left', placement: 'above' },
  { key: 'ev', markerY: plotY(25, PLOT_HEIGHT), preferredSide: 'right', placement: 'beside' },
  { key: 'ac', markerY: plotY(34.58, PLOT_HEIGHT), preferredSide: 'right', placement: 'beside' },
];

const area = (cutoffX: number): LabelArea => ({
  cutoffX,
  plotWidth: 300,
  minTop: -8,
  maxBottom: 108,
});

describe('clampToAxis', () => {
  it('draws an AC above the BAC on the 100 % line', () => {
    expect(clampToAxis(130)).toBe(100);
  });
});

describe('layoutMarkerLabels', () => {
  it('puts the PV label above its point and stacks EV below AC so they do not overlap', () => {
    // PV: 64,17 − 16 − 4. AC: 65,42 − 8. EV wants 75 − 8 = 67, but goes 16 px below AC.
    const [pv, ev, ac] = layoutMarkerLabels(requests, area(150));

    expect(pv.side).toBe('left');
    expect(pv.top).toBeCloseTo(44.17);
    expect(ac.side).toBe('right');
    expect(ac.top).toBeCloseTo(57.42);
    expect(ev.side).toBe('right');
    expect(ev.top).toBeCloseTo(73.42);
  });

  it('keeps the labels inside the plot when the values are near 100 % and the cutoff near the end', () => {
    // EV and AC do not fit on the right (250 + 10 + 112 > 300), so they join PV on
    // the left. PV wants 1,67 − 16 − 4 = −18,33 and EV and AC want 0 − 8 = −8: all
    // three start at the highest top, −8, and stack 16 px apart.
    const nearTheEnd: MarkerLabelRequest[] = [
      { key: 'pv', markerY: plotY(98.33, PLOT_HEIGHT), preferredSide: 'left', placement: 'above' },
      { key: 'ev', markerY: plotY(100, PLOT_HEIGHT), preferredSide: 'right', placement: 'beside' },
      {
        key: 'ac',
        markerY: plotY(clampToAxis(130), PLOT_HEIGHT),
        preferredSide: 'right',
        placement: 'beside',
      },
    ];

    expect(layoutMarkerLabels(nearTheEnd, area(250))).toEqual([
      { key: 'pv', side: 'left', top: -8 },
      { key: 'ev', side: 'left', top: 8 },
      { key: 'ac', side: 'left', top: 24 },
    ]);
  });
});

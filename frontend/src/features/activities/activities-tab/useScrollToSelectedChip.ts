import type { RefObject } from 'react';
import { useCallback, useEffect, useRef } from 'react';
import type { LayoutChangeEvent, ScrollViewInstance } from 'react-native';

import type { Id } from '@/shared/api/types';

/** Space left before the chosen chip, so the previous one still peeks in. */
const SELECTED_CHIP_PEEK = 36;
const SCROLL_START = 0;

type SelectedChipScroll = {
  scrollRef: RefObject<ScrollViewInstance | null>;
  /** Each chip reports where it sits, so the selector can scroll to it once it is chosen. */
  handleChipLayout: (activityId: Id, event: LayoutChangeEvent) => void;
};

/** Keeps the chosen chip in view: scrolls the selector to it when it is laid out or chosen. */
export function useScrollToSelectedChip(selectedId: Id): SelectedChipScroll {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const chipOffsets = useRef(new Map<Id, number>());

  const scrollToChip = useCallback((offset: number) => {
    scrollRef.current?.scrollTo({
      x: Math.max(SCROLL_START, offset - SELECTED_CHIP_PEEK),
      animated: true,
    });
  }, []);

  useEffect(() => {
    const offset = chipOffsets.current.get(selectedId);
    if (offset !== undefined) {
      scrollToChip(offset);
    }
  }, [selectedId, scrollToChip]);

  function handleChipLayout(activityId: Id, event: LayoutChangeEvent) {
    const offset = event.nativeEvent.layout.x;
    chipOffsets.current.set(activityId, offset);
    if (activityId === selectedId) {
      scrollToChip(offset);
    }
  }

  return { scrollRef, handleChipLayout };
}

import { useState, type KeyboardEvent } from 'react';
import { useMediaQuery } from './useMediaQuery';

export function useAutoplayPause(enabled = true) {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canPause = enabled && !reducedMotion;

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!canPause || event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (!event.repeat) setPaused(value => !value);
  }

  return {
    paused,
    reducedMotion,
    controls: {
      'aria-keyshortcuts': canPause ? 'Space Enter' : undefined,
      'aria-description': canPause
        ? paused
          ? 'Autoplay paused. Press Space or Enter to resume when focus and pointer leave.'
          : 'Press Space or Enter to keep autoplay paused after focus and pointer leave.'
        : undefined,
      onKeyDown,
    },
  };
}

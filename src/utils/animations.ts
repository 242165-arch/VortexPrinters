export type RevealDelay = 'none' | 'short' | 'medium' | 'long';

const delayMap: Record<RevealDelay, string> = {
  none: '0ms',
  short: '90ms',
  medium: '180ms',
  long: '270ms',
};

export function revealStyle(delay: RevealDelay = 'none') {
  return {
    animationDelay: delayMap[delay],
  };
}

export type RevealDelay = 'none' | 'short' | 'medium' | 'long';

const delayMap: Record<RevealDelay, string> = {
  none: '0ms',
  short: '90ms',
  medium: '180ms',
  long: '270ms',
};

export function revealStyle(delay: RevealDelay = 'none') {
  return {
    '--reveal-delay': delayMap[delay],
  };
}

export function initScrollReveal() {
  const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');

  if (!nodes.length) {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -8% 0px',
    },
  );

  nodes.forEach((node) => observer.observe(node));

  return () => observer.disconnect();
}

export const isSafari = (): boolean => {
  const ua = navigator.userAgent.toLowerCase();
  return ua.includes('safari') && !ua.includes('chrome');
};

export const isIOS = (): boolean => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
};

export const getSafariVersion = (): number => {
  const match = navigator.userAgent.match(/Version\/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

export const applyPerformanceClass = (element: HTMLElement): void => {
  if (isSafari() || isIOS()) {
    element.classList.add('animate-gpu', 'rounded-fix', 'scroll-optimize');
  }
};
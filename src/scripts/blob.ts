// Pause the SMIL liquid blob under reduced motion.
if (matchMedia('(prefers-reduced-motion:reduce)').matches)
  document.querySelectorAll<SVGSVGElement>('svg.blob').forEach((s) => s.pauseAnimations && s.pauseAnimations());

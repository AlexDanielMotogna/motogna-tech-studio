import { useId } from 'react';

/** Pale blue shapes in the top right and bottom left of a section. The section needs `relative isolate overflow-hidden`. */
export default function CornerWaves() {
  const id = useId();
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 200 170" preserveAspectRatio="none" className="absolute right-0 top-10 -z-10 h-56 w-[45vw] max-w-sm">
        <defs>
          <linearGradient id={`${id}-top`} x1="1" y1="0" x2="0.75" y2="1">
            <stop stopColor="#cfdcff" />
            <stop offset="0.85" stopColor="#e9efff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-bottom`} x1="0" y1="0.4" x2="1" y2="1">
            <stop stopColor="#cfdcff" />
            <stop offset="1" stopColor="#e9efff" />
          </linearGradient>
        </defs>
        <path d="M200 0C110 12 30 75 0 170H200Z" fill={`url(#${id}-top)`} />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 160 105" preserveAspectRatio="none" className="absolute bottom-0 left-0 -z-10 h-36 w-[40vw] max-w-3xs">
        <path d="M0 0C32 52 88 88 160 105H0Z" fill={`url(#${id}-bottom)`} />
      </svg>
    </>
  );
}

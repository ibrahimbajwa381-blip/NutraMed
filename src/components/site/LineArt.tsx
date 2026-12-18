import type { CSSProperties } from "react";

/* Line-drawn botanicals and shapes that drift slowly (.drift in globals.css). Decoration only. */
export function LineArt({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}>
      <g className="drift" style={{ "--d": "-1s", "--t": "11s" } as CSSProperties}><path d="M60 90c40 10 70 40 80 90M60 90c-10 40 0 80 30 110M140 180c-30 10-60 10-80-10M90 60l20 60 40 10" /></g>
      <g className="drift" style={{ "--d": "-3s", "--t": "14s" } as CSSProperties}><path d="M260 80l90-30 70 50-20 90-90 30-70-50zM350 50l-10 100 70 40M340 150l-90 30" /></g>
      <g className="drift" style={{ "--d": "-5s", "--t": "17s" } as CSSProperties}><path d="M1270 40c50-10 90 30 80 80-10 40-60 60-100 40-30-20-30-90 20-120zM1300 40l-40 150M1260 110c30 0 60 10 80 30" /></g>
      <g className="drift" style={{ "--d": "-7s", "--t": "11s" } as CSSProperties}><path d="M1290 320c40-30 120-30 140 0l-20 70c-30 25-80 25-110 5zM1290 320c30 20 100 20 140 0M1320 345c20 10 50 10 70 0" /></g>
      <g className="drift" style={{ "--d": "-9s", "--t": "14s" } as CSSProperties}><path d="M80 470l70-30 50 40-60 40-60-20zM150 440l-10 80M90 490l40-10" /></g>
      <g className="drift" style={{ "--d": "-11s", "--t": "17s" } as CSSProperties}><path d="M1100 560l60-50 90 30M1160 510l-30 90M1160 510l60 90" /></g>
      <g className="drift" style={{ "--d": "-13s", "--t": "11s" } as CSSProperties}><circle cx="60" cy="250" r="22" fill="currentColor" stroke="none" opacity=".35" /></g>
      <g className="drift" style={{ "--d": "-15s", "--t": "14s" } as CSSProperties}><circle cx="1130" cy="140" r="24" fill="currentColor" stroke="none" opacity=".35" /></g>
      <g className="drift" style={{ "--d": "-17s", "--t": "17s" } as CSSProperties}><circle cx="980" cy="70" r="14" fill="currentColor" stroke="none" opacity=".3" /></g>
      <g className="drift" style={{ "--d": "-19s", "--t": "11s" } as CSSProperties}><circle cx="620" cy="560" r="12" fill="currentColor" stroke="none" opacity=".3" /></g>
      <g className="drift" style={{ "--d": "-21s", "--t": "14s" } as CSSProperties}><circle cx="1400" cy="560" r="20" fill="currentColor" stroke="none" opacity=".35" /></g>
    </svg>
  );
}

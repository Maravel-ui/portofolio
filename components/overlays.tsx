/*
  Pieces drawn on top of a 9:16 frame: platform safe zones, the hook card
  and a caption. Sizes are in % of the frame so they hold at any scale.
*/
export function SafeZones({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox="0 0 90 160" preserveAspectRatio="none" aria-hidden>
      <defs>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="1.4" height="4" fill="#FF9E3D" opacity=".55" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="90" height="20" fill="url(#hatch)" />
      <rect x="0" y="125" width="90" height="35" fill="url(#hatch)" />
      <rect x="77" y="20" width="13" height="105" fill="url(#hatch)" />
      <rect x="0.4" y="20" width="76.6" height="105" fill="none" stroke="#FF9E3D" strokeWidth=".5" strokeDasharray="2 1.5" />
    </svg>
  )
}

export function HookCard({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`absolute left-[7%] right-[17%] top-[14%] rounded-[6px] bg-spark px-[6%] py-[4%] text-center font-display font-extrabold uppercase leading-tight text-ink [font-size:clamp(8px,4.4cqw+2px,24px)] ${className}`}>
      {text}
    </div>
  )
}

export function Caption({ words, hot, className = "" }: { words: string[]; hot: number; className?: string }) {
  return (
    <p className={`absolute bottom-[26%] left-[6%] right-[16%] text-center font-display font-extrabold leading-[1.08] text-white [font-size:clamp(10px,6.2cqw+2px,34px)] [text-shadow:0_2px_0_#000,0_-1px_0_#000,1px_0_0_#000,-1px_0_0_#000] ${className}`}>
      {words.map((w, i) => (
        <span key={i} className={i === hot ? "text-[#FF9E3D]" : undefined}>
          {w}{" "}
        </span>
      ))}
    </p>
  )
}

export function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[clamp(12px,2.2vw,26px)] border border-line bg-black [container-type:inline-size] ${className}`}>
      {children}
    </div>
  )
}

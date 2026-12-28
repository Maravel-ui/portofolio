/*
  The one drawn subject of the site: a two-person podcast set at 1600×900.
  Every frame on the page is a crop of this same picture, so the reframing
  story stays honest: same viewpoint, different window.
*/
export const SCENE_W = 1600
export const SCENE_H = 900
/* 9:16 window at full height is 506 wide. */
export const CROP_W = 506
export const CROP_CENTER_X = 547 // dumb centre crop: lands between the two speakers
export const CROP_GUEST_X = 897 // reframed on the guest

export default function Scene({
  view = `0 0 ${SCENE_W} ${SCENE_H}`,
  className,
  title = "Podcast recording: a host and a guest at a table, each with a microphone",
}: {
  view?: string
  className?: string
  title?: string
}) {
  return (
    <svg viewBox={view} preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={title}>
      {/* wall and panels */}
      <rect width="1600" height="900" fill="#1C1F2A" />
      <g fill="#222636">
        <rect x="80" y="90" width="150" height="260" rx="6" />
        <rect x="250" y="90" width="150" height="260" rx="6" />
        <rect x="1200" y="90" width="150" height="260" rx="6" />
        <rect x="1370" y="90" width="150" height="260" rx="6" />
      </g>
      {/* on-air sign: the only thing a centre crop finds */}
      <rect x="680" y="170" width="200" height="74" rx="10" fill="#14161D" stroke="#FF9E3D" strokeWidth="4" />
      <text x="780" y="220" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="32" fill="#FF9E3D" letterSpacing="2">
        ON AIR
      </text>
      {/* shelf with plant */}
      <rect x="700" y="420" width="200" height="12" fill="#2B2F3B" />
      <rect x="770" y="370" width="60" height="50" rx="6" fill="#3A3F52" />
      <path d="M800 372 C780 330 760 320 748 300 M800 372 C805 320 820 300 840 290 M800 372 C800 340 798 320 800 296" stroke="#4E7A5A" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* host, left */}
      <path d="M300 900 C300 735 360 660 450 660 C540 660 600 735 600 900Z" fill="#7B2CBF" />
      <rect x="425" y="590" width="50" height="80" fill="#8A5A44" />
      <circle cx="450" cy="545" r="82" fill="#8A5A44" />
      <path d="M368 535 C370 470 410 455 450 455 C500 455 532 480 532 530 C510 500 470 495 440 500 C410 505 385 515 368 535Z" fill="#1A1410" />
      <path d="M362 545 C362 470 400 440 450 440 C500 440 538 470 538 545" stroke="#0E0F14" strokeWidth="14" fill="none" />
      <rect x="350" y="525" width="26" height="50" rx="10" fill="#0E0F14" />
      <rect x="524" y="525" width="26" height="50" rx="10" fill="#0E0F14" />
      {/* host mic + boom */}
      <path d="M600 120 L700 360 L610 560" stroke="#3A3F52" strokeWidth="10" fill="none" strokeLinejoin="round" />
      <rect x="560" y="540" width="44" height="88" rx="20" fill="#0E0F14" transform="rotate(-20 582 584)" />

      {/* guest, right */}
      <path d="M1000 900 C1000 735 1060 660 1150 660 C1240 660 1300 735 1300 900Z" fill="#3A3F52" />
      <path d="M1112 662 L1150 720 L1188 662Z" fill="#EEEDF2" />
      <rect x="1125" y="590" width="50" height="80" fill="#C48A66" />
      <circle cx="1150" cy="545" r="82" fill="#C48A66" />
      <path d="M1066 560 C1052 470 1100 438 1150 438 C1210 438 1250 475 1236 560 C1228 520 1206 498 1150 496 C1100 498 1074 520 1066 560Z" fill="#4A2C1C" />
      <path d="M1062 545 C1062 470 1100 440 1150 440 C1200 440 1238 470 1238 545" stroke="#FF9E3D" strokeWidth="14" fill="none" />
      <rect x="1050" y="525" width="26" height="50" rx="10" fill="#FF9E3D" />
      <rect x="1224" y="525" width="26" height="50" rx="10" fill="#FF9E3D" />
      {/* guest mic + boom */}
      <path d="M1000 120 L900 360 L990 560" stroke="#3A3F52" strokeWidth="10" fill="none" strokeLinejoin="round" />
      <rect x="996" y="540" width="44" height="88" rx="20" fill="#0E0F14" transform="rotate(20 1018 584)" />

      {/* table */}
      <rect x="0" y="770" width="1600" height="130" fill="#2B2F3B" />
      <rect x="0" y="770" width="1600" height="8" fill="#353A49" />
      <rect x="700" y="712" width="54" height="60" rx="8" fill="#EEEDF2" />
      <rect x="846" y="722" width="44" height="50" rx="8" fill="#9DA1AE" />
    </svg>
  )
}

export function cropView(x: number) {
  return `${x} 0 ${CROP_W} ${SCENE_H}`
}

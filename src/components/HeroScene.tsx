import { useMemo, type CSSProperties } from 'react'

function Cloud({ scale = 1, opacity = 0.9 }: { scale?: number; opacity?: number }) {
  return (
    <svg width={220 * scale} height={70 * scale} viewBox="0 0 220 70" fill="white" opacity={opacity}>
      <ellipse cx={70} cy={45} rx={60} ry={20} />
      <ellipse cx={120} cy={35} rx={50} ry={22} />
      <ellipse cx={165} cy={48} rx={48} ry={16} />
    </svg>
  )
}

function LandscapeArt() {
  return (
    <svg
      viewBox="0 0 1440 460"
      preserveAspectRatio="xMinYMax slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* colline lontane (profondità: più chiare di giorno) */}
      <path
        d="M0 300 C 220 230, 360 250, 560 285 C 760 320, 900 250, 1080 275 C 1240 296, 1360 268, 1440 288 L 1440 460 L 0 460 Z"
        className="fill-[#b9d8e8] dark:fill-[#080d1a]"
      />
      <path
        d="M0 340 C 180 300, 340 328, 520 338 C 720 349, 860 315, 1040 335 C 1220 354, 1340 330, 1440 342 L 1440 460 L 0 460 Z"
        className="fill-[#8fb9d1] dark:fill-[#05070f]"
      />

      {/* pini a sinistra */}
      <g className="fill-[#39664e] dark:fill-[#04060c]">
        <path d="M120 360 L140 300 L160 360 Z" />
        <path d="M126 336 L140 312 L154 336 Z" />
        <path d="M175 362 L190 322 L205 362 Z" />
        <path d="M60 364 L78 316 L96 364 Z" />
      </g>

      {/* pini accanto alla baita */}
      <g className="fill-[#39664e] dark:fill-[#04060c]">
        <path d="M470 366 L488 314 L506 366 Z" />
        <path d="M524 368 L538 330 L552 368 Z" />
      </g>

      {/* pini a destra */}
      <g className="fill-[#39664e] dark:fill-[#04060c]">
        <path d="M1290 360 L1308 306 L1326 360 Z" />
        <path d="M1296 336 L1308 314 L1320 336 Z" />
        <path d="M1350 364 L1366 320 L1382 364 Z" />
        <path d="M1225 362 L1240 322 L1255 362 Z" />
      </g>

      {/* baita in legno, sulla riva a sinistra */}
      <g transform="translate(-485 6)">
        <ellipse cx={812} cy={392} rx={150} ry={26} className="fill-black/10 dark:fill-[#e8d3a2]/16" />
        <rect x={740} y={330} width={150} height={64} className="fill-[#a9703f] dark:fill-[#0c111d]" />
        <path d="M726 332 L815 288 L904 332 Z" className="fill-[#6b3f2a] dark:fill-[#070b14]" />
        <rect x={864} y={300} width={14} height={26} className="fill-[#4a3626] dark:fill-[#080c16]" />
        <rect x={800} y={356} width={24} height={38} className="fill-[#5c3820] dark:fill-[#05070f]" />
        <rect
          x={756}
          y={348}
          width={26}
          height={24}
          className="fill-[#dbeefc] dark:fill-[#e8d3a2]"
          style={{ animation: 'flicker 5s ease-in-out infinite' }}
        />
        <rect
          x={846}
          y={348}
          width={26}
          height={24}
          className="fill-[#e8f4fd] dark:fill-[#f5e6c4]"
          style={{ animation: 'flicker 6.5s ease-in-out infinite' }}
        />
        <rect x={768} y={348} width={1.4} height={24} className="fill-[#7a4a2e] dark:fill-[#0c111d]" />
        <rect x={756} y={359} width={26} height={1.4} className="fill-[#7a4a2e] dark:fill-[#0c111d]" />
        <rect x={858} y={348} width={1.4} height={24} className="fill-[#7a4a2e] dark:fill-[#0c111d]" />
        <rect x={846} y={359} width={26} height={1.4} className="fill-[#7a4a2e] dark:fill-[#0c111d]" />
        <circle cx={792} cy={360} r={3} className="fill-[#8a5a34] dark:fill-[#f5e6c4]">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* riva */}
      <path
        d="M0 396 C 300 388, 600 402, 815 398 C 1040 394, 1200 404, 1440 396 L 1440 460 L 0 460 Z"
        className="fill-[#5f93b0] dark:fill-[#03040a]"
      />
    </svg>
  )
}

export default function HeroScene() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        top: Math.random() * 58,
        left: Math.random() * 100,
        size: Math.random() * 1.8 + 0.8,
        delay: Math.random() * 6,
        duration: Math.random() * 3 + 2.5,
      })),
    [],
  )

  const meteors = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        top: Math.random() * 30 + 8,
        left: Math.random() * 45 + 30,
        width: Math.random() * 50 + 120,
        travel: Math.random() * 280 + 420,
        drop: Math.random() * 240 + 235,
        speed: Math.random() * 1.5 + 5,
        delay: Math.random() * 14 + 4,
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* cielo */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{ background: 'radial-gradient(120% 80% at 72% 8%, #fdf3d8 0%, #a5d6f2 45%, #6db5e4 100%)' }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{ background: 'radial-gradient(120% 80% at 72% 8%, #0d1730 0%, #070c18 42%, #04060c 100%)' }}
      />

      {/* sole (giorno) */}
      <div className="absolute top-[10%] right-[16%] dark:hidden">
        <div
          className="size-28 rounded-full sm:size-36"
          style={{
            background: 'radial-gradient(circle at 38% 34%, #fff9e6 0%, #ffe9a8 55%, #ffd97a 100%)',
            boxShadow: '0 0 90px 40px rgba(255,224,130,0.45)',
            animation: 'glow 7s ease-in-out infinite',
          }}
        />
      </div>

      {/* luna (notte) */}
      <div className="absolute top-[10%] right-[16%] hidden dark:block">
        <div
          className="size-28 rounded-full sm:size-36"
          style={{
            background: 'radial-gradient(circle at 38% 34%, #fdf6e3 0%, #e8d3a2 55%, #b79f6e 100%)',
            boxShadow: '0 0 80px 30px rgba(232,211,162,0.25)',
          }}
        />
      </div>

      {/* nuvole su piani diversi (giorno) */}
      <div
        className="absolute top-[14%] left-[8%] dark:hidden"
        style={{ animation: 'cloud-drift 40s ease-in-out infinite' }}
      >
        <Cloud scale={1} opacity={0.9} />
      </div>
      <div
        className="absolute top-[27%] left-[44%] dark:hidden"
        style={{ animation: 'cloud-drift 28s ease-in-out infinite reverse' }}
      >
        <Cloud scale={0.6} opacity={0.6} />
      </div>
      <div
        className="absolute top-[36%] right-[5%] dark:hidden"
        style={{ animation: 'cloud-drift 34s ease-in-out infinite', animationDelay: '-12s' }}
      >
        <Cloud scale={0.45} opacity={0.45} />
      </div>

      {/* stelle + stelle cadenti (notte) */}
      <div className="absolute inset-0 hidden dark:block">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
        {meteors.map((m) => (
          <span
            key={m.id}
            className="shooting-star"
            style={
              {
                top: `${m.top}%`,
                left: `${m.left}%`,
                width: `${m.width}px`,
                '--travel': `-${m.travel}px`,
                '--drop': `${m.drop}px`,
                animation: `shoot ${m.speed}s linear ${m.delay}s infinite`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* paesaggio */}
      <div className="absolute inset-x-0 bottom-[26%] h-[48%]">
        <LandscapeArt />
      </div>

      {/* lago con riflesso */}
      <div className="absolute inset-x-0 bottom-0 h-[26%] overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[135%] blur-[3px]"
          style={{ animation: 'shimmer 9s ease-in-out infinite' }}
        >
          <LandscapeArt />
        </div>
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background: 'linear-gradient(rgba(190,228,245,0.45) 0%, rgba(120,180,215,0.9) 60%, #6aa9cc 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background: 'linear-gradient(rgba(6,10,20,0.35) 0%, rgba(4,6,12,0.85) 55%, #04060c 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-white/40 dark:bg-[rgba(232,211,162,0.18)]" />
      </div>
    </div>
  )
}

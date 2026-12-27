import React, { useEffect, useState, FC } from 'react';
import { gamesData } from '../data/games';
import type { GameCategory, GameItem } from '../types';
import AnimatedDiv from './AnimatedDiv';
import { useDocumentMeta } from './useDocumentMeta';

type FilterValue = 'all' | GameCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All (10)' },
  { value: 'action', label: 'Action' },
  { value: 'strategy', label: 'Strategy & Puzzle' },
  { value: 'sim', label: 'Sim & Rhythm' },
];

/** Bespoke schematic/editorial SVG thumbnail per game so every card has a distinct robot visual. */
const GameArtwork: FC<{ game: GameItem }> = ({ game }) => {
  switch (game.id) {
    case 'claw-lab':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#0f172a" />
          <g stroke="#1e293b" strokeWidth="1">
            {[30, 60, 90, 120].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="360" y2={y} />)}
            {[45, 90, 135, 180, 225, 270, 315].map((x) => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="150" />)}
          </g>
          {/* Conveyor belt */}
          <rect x="20" y="118" width="210" height="14" rx="7" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
          {[36, 76, 116, 156, 196].map((cx) => <circle key={cx} cx={cx} cy="125" r="4" fill="#94a3b8" />)}
          {/* Sorting bins */}
          <rect x="248" y="102" width="42" height="32" rx="4" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="298" y="102" width="42" height="32" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
          {/* 2-DOF Arm */}
          <rect x="148" y="8" width="44" height="14" rx="3" fill="#475569" />
          <line x1="170" y1="22" x2="118" y2="58" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
          <line x1="118" y1="58" x2="162" y2="90" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="170" cy="22" r="7" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
          <circle cx="118" cy="58" r="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
          <circle cx="162" cy="90" r="5" fill="#e2e8f0" />
          {/* Gripper & fragile core */}
          <path d="M153 94 L147 108 L156 112 M171 94 L177 108 L168 112" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="162,99 170,107 162,115 154,107" fill="#38bdf8" fillOpacity="0.85" stroke="#e0f2fe" strokeWidth="1.2" />
          <rect x="54" y="100" width="20" height="18" rx="3" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.2" />
          <circle cx="104" cy="109" r="9" fill="#10b981" stroke="#d1fae5" strokeWidth="1.2" />
        </svg>
      );
    case 'echo-bot':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#05080f" />
          {/* Sonar rings */}
          <circle cx="130" cy="78" r="24" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.85" />
          <circle cx="130" cy="78" r="50" fill="none" stroke="#38bdf8" strokeWidth="1.3" strokeOpacity="0.55" />
          <circle cx="130" cy="78" r="82" fill="none" stroke="#38bdf8" strokeWidth="1.1" strokeOpacity="0.3" strokeDasharray="6 4" />
          <circle cx="130" cy="78" r="115" fill="none" stroke="#38bdf8" strokeWidth="0.9" strokeOpacity="0.16" />
          {/* Echoed corridor walls */}
          <path d="M40 30 H210 V60 M40 124 H180 V95 H260 V40 H320" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeOpacity="0.7" />
          {/* Robot + Mic array ring */}
          <circle cx="130" cy="78" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="130" cy="78" r="4" fill="#38bdf8" />
          {/* Patrol drone acoustic ripples */}
          <circle cx="275" cy="72" r="14" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeOpacity="0.8" />
          <circle cx="275" cy="72" r="28" fill="none" stroke="#ef4444" strokeWidth="1.1" strokeOpacity="0.45" />
          <polygon points="275,64 282,72 275,80 268,72" fill="#f59e0b" />
          {/* Data core */}
          <circle cx="222" cy="112" r="5" fill="#10b981" />
          <circle cx="222" cy="112" r="10" fill="none" stroke="#10b981" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );
    case 'core-breaker':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#11131a" />
          <g stroke="#27272a" strokeWidth="1">
            {[25, 50, 75, 100, 125].map((y) => <line key={y} x1="0" y1={y} x2="360" y2={y} />)}
          </g>
          {/* Laser beam & ricochet */}
          <polyline points="118,78 214,42 292,86" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="10 4" />
          <line x1="118" y1="78" x2="255" y2="78" stroke="#38bdf8" strokeWidth="3" strokeOpacity="0.85" />
          {/* Player mech + orbit drone */}
          <circle cx="105" cy="78" r="24" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="4 4" />
          <circle cx="105" cy="54" r="4" fill="#a855f7" />
          <polygon points="92,66 122,78 92,90 100,78" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
          {/* Boss Mech */}
          <polygon points="285,50 315,65 315,95 285,110 255,95 255,65" fill="#3f1d2e" stroke="#f43f5e" strokeWidth="2.5" />
          <circle cx="285" cy="80" r="11" fill="#f43f5e" />
          <circle cx="285" cy="80" r="5" fill="#fff1f2" />
          {/* Enemy bullets */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={285 + Math.cos(rad) * 42} cy={80 + Math.sin(rad) * 42} r="3.2" fill="#fb923c" />;
          })}
        </svg>
      );
    case 'servo-beat':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#130f26" />
          {/* 4-lane highway */}
          <polygon points="115,10 245,10 285,145 75,145" fill="#1e1b4b" stroke="#4338ca" strokeWidth="1.5" />
          <line x1="147.5" y1="10" x2="127.5" y2="145" stroke="#312e81" strokeWidth="1.2" />
          <line x1="180" y1="10" x2="180" y2="145" stroke="#312e81" strokeWidth="1.2" />
          <line x1="212.5" y1="10" x2="232.5" y2="145" stroke="#312e81" strokeWidth="1.2" />
          {/* Judgment line */}
          <line x1="82" y1="122" x2="278" y2="122" stroke="#e879f9" strokeWidth="2.5" />
          {/* Hold note + gear notes */}
          <rect x="193" y="42" width="16" height="58" rx="6" fill="#a855f7" fillOpacity="0.65" stroke="#e9d5ff" strokeWidth="1.5" />
          <rect x="112" y="88" width="28" height="12" rx="4" fill="#38bdf8" />
          <rect x="148" y="54" width="26" height="11" rx="4" fill="#f472b6" />
          <rect x="224" y="102" width="30" height="12" rx="4" fill="#34d399" />
          {/* Equalizer bars left & right */}
          {[22, 34, 46, 58].map((x, i) => (
            <rect key={`l${x}`} x={x} y={115 - [32, 54, 42, 66][i]} width="7" height={[32, 54, 42, 66][i]} rx="2" fill="#818cf8" fillOpacity="0.7" />
          ))}
          {[295, 307, 319, 331].map((x, i) => (
            <rect key={`r${x}`} x={x} y={115 - [60, 38, 52, 28][i]} width="7" height={[60, 38, 52, 28][i]} rx="2" fill="#c084fc" fillOpacity="0.7" />
          ))}
        </svg>
      );
    case 'circuit-mind':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#06201a" />
          {/* Gold PCB traces */}
          <g fill="none" stroke="#d97706" strokeWidth="1.6" strokeOpacity="0.45">
            <path d="M18 32 H70 L90 52 H130" />
            <path d="M240 42 H290 L310 22 H346" />
            <path d="M18 118 H84 L106 96" />
            <path d="M250 112 H310 L330 92" />
          </g>
          {/* Logic Grid */}
          <g transform="translate(105, 22)">
            {[0, 1, 2, 3, 4].map((c) =>
              [0, 1, 2].map((r) => (
                <rect
                  key={`${c}-${r}`}
                  x={c * 30}
                  y={r * 34}
                  width="26"
                  height="30"
                  rx="4"
                  fill={c === 4 && r === 0 ? '#065f46' : c === 2 && r === 1 ? '#1e3a5f' : '#0b2e26'}
                  stroke={c === 4 && r === 0 ? '#34d399' : '#134e4a'}
                  strokeWidth="1.5"
                />
              ))
            )}
            {/* Robot marker */}
            <polygon points="13,75 21,83 13,91 5,83" fill="#fbbf24" />
            {/* Path arrow */}
            <path d="M22 83 H73 V49 H133 V24" fill="none" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 3" />
            {/* Glowing target LED */}
            <circle cx="133" cy="15" r="6" fill="#34d399" />
          </g>
        </svg>
      );
    case 'mech-tactics':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#1c1917" />
          {/* Isometric 4x4 preview board */}
          <g transform="translate(180, 26)">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const x = (c - r) * 28;
                const y = (c + r) * 14;
                const isPit = r === 2 && c === 3;
                const isBldg = r === 3 && c === 1;
                return (
                  <polygon
                    key={`${r}-${c}`}
                    points={`${x},${y} ${x + 26},${y + 13} ${x},${y + 26} ${x - 26},${y + 13}`}
                    fill={isPit ? '#0c0a09' : isBldg ? '#1e3a5f' : '#292524'}
                    stroke={isPit ? '#84cc16' : '#57534e'}
                    strokeWidth="1.2"
                  />
                );
              })
            )}
            {/* Allied Mech */}
            <rect x="-36" y="42" width="14" height="18" rx="3" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
            {/* Enemy Mech */}
            <rect x="18" y="42" width="14" height="18" rx="3" fill="#f97316" stroke="#ffedd5" strokeWidth="1.2" />
            {/* Push telegraph arrow */}
            <path d="M-18 52 L14 52" stroke="#facc15" strokeWidth="2.5" markerEnd="none" />
            <polygon points="16,52 9,47 9,57" fill="#facc15" />
            <path d="M34 55 L52 64" stroke="#84cc16" strokeWidth="2" strokeDasharray="3 2" />
          </g>
        </svg>
      );
    case 'biped-stride':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#f1f5f9" />
          {/* Lab height ruler lines */}
          <g stroke="#cbd5e1" strokeWidth="1">
            {[30, 60, 90, 120].map((y) => <line key={y} x1="0" y1={y} x2="360" y2={y} />)}
          </g>
          {/* Floor & ramp & hurdle */}
          <path d="M0 124 H175 L220 106 H270 L295 124 H360 V150 H0 Z" fill="#334155" />
          <line x1="0" y1="124" x2="175" y2="124" stroke="#f59e0b" strokeWidth="3" />
          <rect x="295" y="96" width="8" height="28" fill="#ea580c" />
          {/* CoM plumb line */}
          <line x1="148" y1="62" x2="148" y2="124" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="148" cy="62" r="4.5" fill="#0284c7" />
          {/* Articulated Bipedal Robot */}
          <rect x="136" y="34" width="24" height="16" rx="5" fill="#1e293b" />
          <rect x="148" y="38" width="9" height="5" rx="2" fill="#38bdf8" />
          <rect x="138" y="52" width="20" height="28" rx="4" fill="#ea580c" stroke="#1e293b" strokeWidth="2" />
          {/* Back leg & Front striding leg */}
          <polyline points="145,80 130,101 118,122" fill="none" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="152,80 172,96 170,118" fill="none" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="148" cy="80" r="4" fill="#f59e0b" />
        </svg>
      );
    case 'turret-foundry':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#0f172a" />
          {/* Winding factory path */}
          <polyline points="10,44 130,44 130,108 250,108 250,58 320,58" fill="none" stroke="#1e293b" strokeWidth="26" strokeLinejoin="round" />
          <polyline points="10,44 130,44 130,108 250,108 250,58 320,58" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="6 6" />
          {/* Reactor */}
          <circle cx="322" cy="58" r="16" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2.5" />
          <circle cx="322" cy="58" r="7" fill="#bfdbfe" />
          {/* Turrets (Cryo + Tesla synergy) */}
          <circle cx="182" cy="68" r="28" fill="#38bdf8" fillOpacity="0.1" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="171" y="57" width="22" height="22" rx="4" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="78" y="72" width="22" height="22" rx="4" fill="#4338ca" stroke="#a5b4fc" strokeWidth="1.8" />
          {/* Chain lightning arc */}
          <polyline points="182,68 158,86 130,104 130,72 95,44" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
          {/* Enemy drones */}
          <circle cx="95" cy="44" r="6" fill="#f43f5e" />
          <circle cx="130" cy="72" r="6" fill="#f43f5e" />
          <circle cx="130" cy="104" r="7" fill="#fb923c" />
        </svg>
      );
    case 'drift-drive':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#09131c" />
          {/* Sweeping track curve */}
          <path d="M-10 128 C 70 128, 90 36, 195 36 C 285 36, 290 112, 375 112" fill="none" stroke="#1e293b" strokeWidth="52" />
          <path d="M-10 128 C 70 128, 90 36, 195 36 C 285 36, 290 112, 375 112" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="8 8" />
          {/* Skid marks */}
          <path d="M120 66 Q 155 44, 186 42" fill="none" stroke="#020617" strokeWidth="4" strokeOpacity="0.7" />
          <path d="M126 76 Q 160 54, 192 52" fill="none" stroke="#020617" strokeWidth="4" strokeOpacity="0.7" />
          {/* LiDAR ray fan */}
          <g stroke="#22d3ee" strokeWidth="1.1" strokeOpacity="0.55">
            <line x1="188" y1="48" x2="248" y2="24" />
            <line x1="188" y1="48" x2="262" y2="44" />
            <line x1="188" y1="48" x2="255" y2="68" />
            <line x1="188" y1="48" x2="228" y2="82" />
            <line x1="188" y1="48" x2="210" y2="16" />
          </g>
          {/* Robot Race Car angled in drift */}
          <g transform="translate(188, 48) rotate(24)">
            <rect x="-15" y="-8" width="30" height="16" rx="4" fill="#06b6d4" stroke="#ecfeff" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="4" fill="#083344" stroke="#67e8f9" strokeWidth="1.5" />
          </g>
          {/* Drift sparks */}
          <circle cx="168" cy="46" r="2.5" fill="#f97316" />
          <circle cx="161" cy="52" r="2" fill="#e879f9" />
          <circle cx="172" cy="58" r="2" fill="#facc15" />
        </svg>
      );
    case 'maid-bot-cafe':
    default:
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="150" fill="#fef3c7" />
          {/* Cozy wood floor planks */}
          <g stroke="#fde68a" strokeWidth="1.2">
            {[30, 60, 90, 120].map((y) => <line key={y} x1="0" y1={y} x2="360" y2={y} />)}
          </g>
          {/* Cafe counter */}
          <rect x="20" y="18" width="130" height="32" rx="6" fill="#92400e" />
          <rect x="34" y="25" width="24" height="18" rx="3" fill="#e2e8f0" />
          <circle cx="96" cy="34" r="9" fill="#10b981" stroke="#fef3c7" strokeWidth="2" />
          {/* Round tables */}
          <circle cx="255" cy="96" r="24" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="92" cy="108" r="20" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
          {/* Adorable Maid-Bot */}
          <g transform="translate(182, 74)">
            {/* Apron body */}
            <path d="M-16 8 L16 8 L22 34 L-22 34 Z" fill="#1e293b" />
            <path d="M-10 10 L10 10 L13 34 L-13 34 Z" fill="#ffffff" />
            {/* Head + Frill headband */}
            <path d="M-16 -14 Q0 -26 16 -14" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
            <rect x="-17" y="-14" width="34" height="22" rx="9" fill="#334155" stroke="#db2777" strokeWidth="1.8" />
            {/* Happy visor eyes ^ ^ */}
            <path d="M-10 -2 Q-7 -7 -4 -2 M4 -2 Q7 -7 10 -2" fill="none" stroke="#f9a8d4" strokeWidth="2.2" strokeLinecap="round" />
            {/* Serving tray */}
            <ellipse cx="26" cy="12" rx="12" ry="4" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
            <rect x="22" y="3" width="8" height="8" rx="2" fill="#f43f5e" />
          </g>
          {/* Heart particle */}
          <path d="M255 60 c-3-5 -10-3 -10 2 c0 5 10 10 10 10 c0 0 10-5 10-10 c0-5 -7-7 -10-2z" fill="#ec4899" />
        </svg>
      );
  }
};

const GamesPage: FC = () => {
  const [filter, setFilter] = useState<FilterValue>('all');

  useDocumentMeta(
    'Games | Kaneyoshi Hiratsuka',
    'Ten original robot-themed browser mini-games across ten distinct genres — physics manipulation, acoustic stealth, roguelite, rhythm, programming puzzle, tactics, bipedal balance, tower defense, drift racing, and maid-bot cafe sim.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visibleGames =
    filter === 'all' ? gamesData : gamesData.filter((g) => g.category === filter);

  return (
    <section id="games" className="pt-28 pb-20 lg:pt-32 lg:pb-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedDiv>
          <div className="max-w-5xl mx-auto mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-ink font-heading">
              Robot Mini-Games
            </h1>
            <p className="mt-3 text-ink-light max-w-2xl leading-relaxed">
              Ten original robot-themed mini-games spanning ten distinct genres — from 2-DOF arm
              manipulation and acoustic sonar stealth to bipedal balance physics and a maid-bot cafe.
              Every game runs directly in desktop and mobile browsers with synthesized Web Audio.
            </p>

            {/* Category filter pills */}
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter games by category">
              {FILTERS.map((f) => {
                const active = filter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.value)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                      active
                        ? 'bg-accent text-white border-accent shadow-sm'
                        : 'bg-paper text-ink-light border-hair hover:bg-accent-soft hover:text-accent'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedDiv>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGames.map((game, index) => (
            <AnimatedDiv key={game.id} delay={index * 50}>
              <a
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col h-full bg-paper border border-hair rounded-xl overflow-hidden shadow-sm transition-all duration-200 hover:border-accent/50 hover:shadow-md hover:-translate-y-0.5"
              >
                {/* Artwork header */}
                <div className="relative aspect-[12/5] w-full overflow-hidden border-b border-hair bg-slate-900">
                  <GameArtwork game={game} />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/65 backdrop-blur-sm text-[11px] font-semibold tracking-wider text-white tabular-nums">
                    #{game.number}
                  </span>
                  <span
                    className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white shadow-sm"
                    style={{ backgroundColor: game.accent }}
                  >
                    {game.genre}
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                        {game.title}
                      </h2>
                      <p className="text-xs font-medium text-ink-muted mt-0.5">{game.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-soft text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                      Play
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5h5m0 0v5m0-5L10 14M5 9v10a1 1 0 001 1h10"
                        />
                      </svg>
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-ink-light leading-relaxed flex-1">
                    {game.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-hair flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      {game.tags.map((tag) => (
                        <span key={tag} className="font-medium text-ink-faint">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] text-ink-muted font-mono">{game.controls}</span>
                  </div>
                </div>
              </a>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesPage;

import { assetUrl } from '../../utils/assetUrl';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export interface ProcessStage {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const DEFAULT_STAGES: ProcessStage[] = [
  {
    id: 'raw',
    title: 'Raw Materials',
    subtitle: 'Grade-verified alloys & polymers',
    image: assetUrl('images/process-raw.png'),
  },
  {
    id: 'processing',
    title: 'Processing',
    subtitle: 'CNC & automated molding lines',
    image: assetUrl('images/process-processing.png'),
  },
  {
    id: 'quality',
    title: 'Quality Check',
    subtitle: 'Optical & tolerance inspection',
    image: assetUrl('images/process-quality.png'),
  },
  {
    id: 'final',
    title: 'Final Products',
    subtitle: 'Export-ready batch dispatch',
    image: assetUrl('images/process-final.png'),
  },
];

interface Props {
  stages?: ProcessStage[];
  holdMs?: number;
  transitionMs?: number;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

export default function ProcessOvalOrbit({
  stages = DEFAULT_STAGES,
  holdMs = 2000,
  transitionMs = 700,
}: Props) {
  const isMobile = useIsMobile();
  const count = stages.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [orbitAngle, setOrbitAngle] = useState(0); // radians, front spotlight is at PI/2 (bottom-center)

  const angleRef = useRef(0);
  const activeRef = useRef(0);
  const phaseRef = useRef<'hold' | 'move'>('hold');
  const phaseStartRef = useRef<number>(performance.now());
  const startAngleRef = useRef(0);
  const targetAngleRef = useRef(0);

  const stepAngle = (Math.PI * 2) / count;

  const radii = useMemo(
    () => (isMobile ? { rx: 100, ry: 68, height: 300, card: 74 } : { rx: 235, ry: 102, height: 370, card: 108 }),
    [isMobile]
  );

  const focusStage = (index: number) => {
    const normalized = ((index % count) + count) % count;
    const now = performance.now();
    // Rotate orbit so `normalized` lands at front spotlight (angle = 0 relative to front)
    const desired = -normalized * stepAngle;
    // Shortest angular delta
    let diff = desired - angleRef.current;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    activeRef.current = normalized;
    setActiveIndex(normalized);
    startAngleRef.current = angleRef.current;
    targetAngleRef.current = angleRef.current + diff;
    phaseRef.current = 'move';
    phaseStartRef.current = now;
  };

  useEffect(() => {
    let rafId = 0;
    phaseStartRef.current = performance.now();

    const tick = (now: number) => {
      if (!paused || phaseRef.current === 'move') {
        const elapsed = now - phaseStartRef.current;

        if (phaseRef.current === 'hold') {
          if (elapsed >= holdMs) {
            const nextIdx = (activeRef.current + 1) % count;
            activeRef.current = nextIdx;
            setActiveIndex(nextIdx);
            startAngleRef.current = angleRef.current;
            targetAngleRef.current = angleRef.current - stepAngle;
            phaseRef.current = 'move';
            phaseStartRef.current = now;
          }
        } else {
          const t = Math.min(elapsed / transitionMs, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const nextAngle =
            startAngleRef.current + (targetAngleRef.current - startAngleRef.current) * eased;
          angleRef.current = nextAngle;
          setOrbitAngle(nextAngle);

          if (t >= 1) {
            phaseRef.current = 'hold';
            phaseStartRef.current = now;
          }
        }
      } else {
        // Keep hold timer anchored while paused so resume feels natural
        phaseStartRef.current = now - Math.min(now - phaseStartRef.current, holdMs - 200);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, count, holdMs, transitionMs, stepAngle]);

  const currentStage = stages[activeIndex];

  return (
    <section
      aria-label="Our Manufacturing Process"
      className="relative overflow-hidden bg-[var(--navy)] text-white py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[var(--emerald)]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left copy */}
        <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--fresh-green)]">
            MatrixMFG Workflow
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl leading-tight">
            Our Manufacturing Process
          </h2>
          <p className="text-sm sm:text-base text-white/80">
            From raw materials to exceptional products â€” with precision and care.
          </p>

          <div className="rounded-2xl bg-white/8 border border-white/15 p-4 text-left backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[var(--fresh-green)] font-semibold">
                Stage 0{activeIndex + 1} / 0{count}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1 text-xs text-white/80 hover:text-white cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </button>
            </div>
            <div className="font-heading font-semibold text-base mt-1">{currentStage.title}</div>
            <div className="text-xs text-white/75">{currentStage.subtitle}</div>
          </div>

          <div className="pt-1 flex flex-wrap justify-center lg:justify-start gap-3">
            <Link
              to="/manufacturing"
              className="btn-dynamic inline-flex items-center gap-2 rounded-full bg-[var(--emerald)] hover:bg-[#097344] text-white text-sm font-semibold px-6 py-3"
            >
              <span>Discover More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right oval orbit */}
        <div
          className="lg:col-span-8 flex flex-col items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            className="relative w-full max-w-[680px] flex items-center justify-center select-none"
            style={{ height: `${radii.height}px` }}
          >
            {/* Oval track, sized in the same pixels as the card positions */}
            <div
              aria-hidden="true"
              className="absolute rounded-[50%] border-2 border-dashed border-[var(--fresh-green)]/30 pointer-events-none"
              style={{ width: radii.rx * 2, height: radii.ry * 2 }}
            />

            {/* Orbiting oval cards */}
            {stages.map((stage, idx) => {
              // Start at bottom-front (PI/2) so active item zooms forward cleanly
              const theta = Math.PI / 2 + idx * stepAngle + orbitAngle;
              const x = Math.cos(theta) * radii.rx;
              const y = Math.sin(theta) * radii.ry;

              // Depth factor: front (sin = +1) is biggest & brightest, back (sin = -1) recedes
              const depth = (Math.sin(theta) + 1) / 2; // 0..1
              const isActive = idx === activeIndex;
              const scale = (0.72 + depth * 0.36) * (isActive ? 1.18 : 1);
              const zIndex = Math.round(10 + depth * 30 + (isActive ? 15 : 0));
              const opacity = 0.55 + depth * 0.45;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => focusStage(idx)}
                  style={{
                    width: `${radii.card}px`,
                    height: `${Math.round(radii.card * 0.72)}px`,
                    transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className={`group absolute rounded-[999px] overflow-hidden border-2 transition-[border-color,box-shadow,scale] duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[var(--fresh-green)] shadow-[0_0_0_6px_rgba(76,212,131,0.22),0_18px_36px_rgba(0,0,0,0.5)]'
                      : 'border-white/35 hover:border-[var(--fresh-green)]/80'
                  }`}
                  aria-label={`${stage.title} â€” ${stage.subtitle}`}
                >
                  <img
                    src={stage.image}
                    alt={stage.title}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="sr-only">{stage.title}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile & desktop stage selector pills */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {stages.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => focusStage(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--emerald)] text-white shadow-md scale-105'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {stage.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

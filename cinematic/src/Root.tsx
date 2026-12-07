import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/figtree';
import '@fontsource/jetbrains-mono/700.css';
import React from 'react';
import {
  AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig, random, Easing,
} from 'remotion';

const NAVY = '#0b1062', NIGHT = '#04051c', RED = '#e60028', YEL = '#ffc72c', BLUE = '#4c63ff', PAPER = '#f3f4fb';
const DISPLAY = '"Archivo Variable", Archivo, sans-serif';
const BODY = '"Figtree Variable", Figtree, sans-serif';
const MONO = '"JetBrains Mono", monospace';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const eOut = Easing.bezier(0.16, 1, 0.3, 1);
const eIn = Easing.bezier(0.7, 0, 0.84, 0);

/* ---------- shared layers ---------- */
const Floor: React.FC<{speed?: number; color?: string}> = ({speed = 14, color = 'rgba(120,140,255,.35)'}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: -1200, right: -1200, top: 560, height: 1400, transform: 'perspective(700px) rotateX(74deg)', transformOrigin: '50% 0',
      backgroundImage: `linear-gradient(${color} 2px, transparent 2px), linear-gradient(90deg, ${color} 2px, transparent 2px)`,
      backgroundSize: '160px 160px', backgroundPosition: `0 ${f * speed}px`,
      maskImage: 'linear-gradient(transparent, #000 30%, #000)', WebkitMaskImage: 'linear-gradient(transparent, #000 30%, #000)', opacity: 0.8}} />
  );
};

const Sparks: React.FC<{seed: string; n?: number; start?: number; color?: string}> = ({seed, n = 70, start = 0, color = '#fff'}) => {
  const f = useCurrentFrame() - start;
  if (f < 0) return null;
  return (
    <AbsoluteFill>
      {Array.from({length: n}).map((_, i) => {
        const a = random(seed + 'a' + i) * Math.PI * 2;
        const sp = 6 + random(seed + 's' + i) * 26;
        const d = sp * f * (1 - Math.min(1, f / 90) * 0.5);
        const x = 960 + Math.cos(a) * d, y = 540 + Math.sin(a) * d * 0.7;
        const op = interpolate(f, [0, 6, 50], [0, 1, 0], clamp) * (0.4 + random(seed + 'o' + i) * 0.6);
        const len = 8 + sp * 2.2;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: len, height: 3, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${color})`, transform: `rotate(${a}rad)`, transformOrigin: '0 50%', opacity: op}} />;
      })}
    </AbsoluteFill>
  );
};

const Dust: React.FC<{seed: string}> = ({seed}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({length: 60}).map((_, i) => {
        const x = random(seed + 'x' + i) * 1920 + Math.sin(f / 30 + i) * 12;
        const y = (random(seed + 'y' + i) * 1200 - f * (0.6 + random(seed + 'v' + i) * 1.4)) % 1200;
        const r = 1 + random(seed + 'r' + i) * 2.5;
        return <div key={i} style={{position: 'absolute', left: x, top: (y + 1200) % 1200 - 60, width: r * 2, height: r * 2, borderRadius: '50%', background: '#fff', opacity: 0.15 + 0.35 * Math.abs(Math.sin(f / 20 + i))}} />;
      })}
    </AbsoluteFill>
  );
};

const Letterbox: React.FC<{openAt: number; dur?: number}> = ({openAt, dur = 20}) => {
  const f = useCurrentFrame();
  const h = interpolate(f, [openAt, openAt + dur], [130, 0], {...clamp, easing: eOut});
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#000', zIndex: 50}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#000', zIndex: 50}} />
    </>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{zIndex: 45, pointerEvents: 'none', opacity: 0.07, mixBlendMode: 'overlay',
      backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\'/></filter><rect width=\'200\' height=\'200\' filter=\'url(%23n)\'/></svg>")',
      backgroundPosition: `${(f * 37) % 200}px ${(f * 53) % 200}px`}} />
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{zIndex: 44, background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,.65) 100%)'}} />
);

const Flare: React.FC<{at: number; y?: number; color?: string}> = ({at, y = 540, color = '255,255,255'}) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at, at + 40], [-300, 2200], {...clamp, easing: Easing.inOut(Easing.quad)});
  const op = interpolate(f, [at, at + 8, at + 32, at + 40], [0, 1, 1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', opacity: op, zIndex: 30, mixBlendMode: 'screen'}}>
      <div style={{position: 'absolute', left: x - 500, top: y - 3, width: 1000, height: 6, background: `linear-gradient(90deg, transparent, rgba(${color},.9), transparent)`, filter: 'blur(2px)'}} />
      <div style={{position: 'absolute', left: x - 140, top: y - 140, width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(${color},.85), transparent)`}} />
    </div>
  );
};


const Glow: React.FC<{f: number; speed: number; opacity: number}> = ({f, speed, opacity}) => {
  const a = (f * speed * Math.PI) / 180;
  const spots = [RED, YEL, BLUE].map((c, i) => {
    const ang = a + (i * Math.PI * 2) / 3;
    return `radial-gradient(520px 520px at ${960 + Math.cos(ang) * 260}px ${540 + Math.sin(ang) * 200}px, ${c}cc, transparent 70%)`;
  });
  return <AbsoluteFill style={{background: spots.join(','), opacity}} />;
};

/* ---------- section bumper ---------- */
type BumperProps = {part: string; word: string; sub: string; accent: string; ink: string; seed: string};

const Bumper: React.FC<BumperProps> = ({part, word, sub, accent, ink, seed}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames: D} = useVideoConfig();
  const chars = [...word].map(c => (c === ' ' ? '\u00A0' : c));
  const fs = Math.min(260, 1600 / (chars.length * 0.9));

  // camera push-through at the end
  const push = interpolate(f, [D - 28, D], [1, 7], {...clamp, easing: eIn});
  const pushBlur = interpolate(f, [D - 20, D], [0, 30], clamp);
  const endFade = interpolate(f, [D - 14, D], [0, 1], clamp);
  const drift = interpolate(f, [0, D], [1.08, 1], clamp);

  const bars = [RED, YEL, BLUE];
  return (
    <AbsoluteFill style={{background: `radial-gradient(1200px 800px at 50% 55%, #1d2aa8 0%, ${NAVY} 45%, ${NIGHT} 100%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${drift})`}}>
        <Floor />
        <Dust seed={seed} />
      </AbsoluteFill>

      {/* diagonal accent bars wipe */}
      {bars.map((c, i) => {
        const x = interpolate(f, [i * 4, i * 4 + 22], [-2600, 2600], {...clamp, easing: Easing.inOut(Easing.cubic)});
        return <div key={i} style={{position: 'absolute', left: x, top: -300, width: 260 - i * 60, height: 1700, background: c, transform: 'rotate(18deg)', opacity: 0.9, zIndex: 20}} />;
      })}

      {/* halo behind word */}
      <Glow f={f} speed={3} opacity={interpolate(f, [10, 40], [0, 0.55], clamp)} />

      <Sparks seed={seed} start={22} color={accent} />

      <AbsoluteFill style={{transform: `scale(${push})`, filter: pushBlur > 0.1 ? `blur(${pushBlur}px)` : undefined, alignItems: 'center', justifyContent: 'center', zIndex: 25}}>
        {/* PART label */}
        <div style={{position: 'absolute', top: 300, display: 'flex', alignItems: 'center', gap: 24, fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: '.3em', color: PAPER,
          opacity: interpolate(f, [8, 22], [0, 1], clamp), transform: `translateY(${interpolate(f, [8, 30], [30, 0], {...clamp, easing: eOut})}px)`}}>
          <span style={{width: interpolate(f, [10, 40], [0, 120], {...clamp, easing: eOut}), height: 3, background: accent}} />
          {part}
          <span style={{width: interpolate(f, [10, 40], [0, 120], {...clamp, easing: eOut}), height: 3, background: accent}} />
        </div>

        {/* outline ghost word */}
        <div style={{position: 'absolute', fontFamily: DISPLAY, fontWeight: 900, fontStretch: '125%', fontSize: fs, letterSpacing: '-.02em', color: 'transparent',
          WebkitTextStroke: `3px ${accent}`, opacity: interpolate(f, [30, 50], [0, 0.5], clamp),
          transform: `translate(${interpolate(f, [30, D], [-40, 40])}px, ${18}px) scale(1.12)`, whiteSpace: 'nowrap'}}>{word}</div>

        {/* main word, per-char slam */}
        <div style={{display: 'flex', fontFamily: DISPLAY, fontWeight: 900, fontStretch: '125%', fontSize: fs, letterSpacing: '-.02em', whiteSpace: 'nowrap', position: 'relative'}}>
          {chars.map((c, i) => {
            const s = spring({frame: f - 18 - i * 3, fps, config: {damping: 14, stiffness: 140}});
            const op = interpolate(f - 18 - i * 3, [0, 6], [0, 1], clamp);
            return (
              <span key={i} style={{display: 'inline-block', color: '#fff', opacity: op,
                transform: `scale(${interpolate(s, [0, 1], [2.8, 1])}) translateY(${interpolate(s, [0, 1], [-60, 0])}px)`,
                filter: `blur(${interpolate(s, [0, 1], [24, 0], clamp)}px)`,
                textShadow: `0 0 60px rgba(120,140,255,.6), 0 0 ${interpolate(f, [40, 60, 90], [0, 50, 20], clamp)}px ${accent}`}}>{c}</span>
            );
          })}
          {/* sheen */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden', mixBlendMode: 'overlay', pointerEvents: 'none'}}>
            <div style={{position: 'absolute', top: -100, bottom: -100, width: 260, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.95), transparent)',
              left: interpolate(f, [52, 76], [-400, 2200], {...clamp, easing: Easing.inOut(Easing.quad)}), transform: 'skewX(-18deg)'}} />
          </div>
        </div>

        {/* subtitle chip */}
        <div style={{position: 'absolute', top: 760, padding: '16px 34px 14px', borderRadius: 12, background: accent, color: ink, fontFamily: BODY, fontWeight: 800, fontSize: 44,
          clipPath: `inset(0 ${interpolate(f, [48, 66], [100, 0], {...clamp, easing: eOut})}% 0 0)`}}>{sub}</div>
      </AbsoluteFill>

      <Flare at={44} y={540} />
      <Vignette />
      <Grain />
      <Letterbox openAt={D} />
      {/* initial white flash + end fade to slide navy */}
      <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 6], [0.9, 0], clamp), zIndex: 60}} />
      <AbsoluteFill style={{background: NAVY, opacity: endFade, zIndex: 61}} />
    </AbsoluteFill>
  );
};

/* ---------- opening cinematic ---------- */
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames: D} = useVideoConfig();

  // warp phase 0-60
  const warp = interpolate(f, [0, 60], [0, 1], clamp);
  const head = interpolate(f, [0, 58], [4, 900], {...clamp, easing: Easing.in(Easing.exp)});
  const flash = interpolate(f, [56, 60, 78], [0, 1, 0], clamp);

  const push = interpolate(f, [D - 26, D], [1, 6], {...clamp, easing: eIn});
  const pushBlur = interpolate(f, [D - 18, D], [0, 30], clamp);

  const sset = [...'SSET'];
  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      {/* warp streaks */}
      <AbsoluteFill style={{opacity: interpolate(f, [0, 10, 56, 70], [0, 1, 1, 0], clamp)}}>
        {Array.from({length: 140}).map((_, i) => {
          const a = random('w' + i) * Math.PI * 2;
          const base = random('b' + i) * 600;
          const r0 = (base + f * (10 + warp * 60)) % 1300;
          const len = 20 + warp * 380 * random('l' + i);
          const col = [RED, YEL, '#8fa0ff', '#fff'][i % 4];
          return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(a) * r0, top: 540 + Math.sin(a) * r0, width: len, height: 2 + random('h' + i) * 2,
            background: `linear-gradient(90deg, transparent, ${col})`, transform: `rotate(${a}rad)`, transformOrigin: '0 50%', opacity: 0.8}} />;
        })}
        <div style={{position: 'absolute', left: 960 - head / 2, top: 540 - head / 2, width: head, height: head, borderRadius: '50%',
          background: 'radial-gradient(closest-side, #fff, rgba(255,230,180,.6) 40%, transparent)'}} />
        <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: '.5em', color: YEL,
          opacity: interpolate(f, [8, 18, 46, 56], [0, 1, 1, 0], clamp)}}>NOW ARRIVING · PLATFORM 1</div>
      </AbsoluteFill>

      {/* title phase */}
      <AbsoluteFill style={{opacity: interpolate(f, [58, 64], [0, 1], clamp), transform: `scale(${push})`, filter: pushBlur > 0.1 ? `blur(${pushBlur}px)` : undefined}}>
        <AbsoluteFill style={{background: `radial-gradient(1200px 800px at 50% 50%, #1d2aa8 0%, ${NAVY} 45%, ${NIGHT} 100%)`}} />
        <Floor speed={22} />
        <Dust seed="intro" />
        <Glow f={f} speed={2} opacity={0.5} />
        <Sparks seed="intro" start={60} n={90} color={YEL} />

        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', top: 250, fontFamily: BODY, fontWeight: 300, fontSize: 46, color: '#c4c9ea',
            letterSpacing: `${interpolate(f, [66, 100], [0.6, 0.04], {...clamp, easing: eOut})}em`, opacity: interpolate(f, [66, 86], [0, 1], clamp)}}>
            Welcome Marie Curie Highschool
          </div>
          <div style={{display: 'flex', gap: 10, fontFamily: DISPLAY, fontWeight: 900, fontStretch: '125%', fontSize: 340, lineHeight: 1, perspective: 900, marginTop: -40}}>
            {sset.map((c, i) => {
              const s = spring({frame: f - 66 - i * 4, fps, config: {damping: 12, stiffness: 120}});
              return <span key={i} style={{display: 'inline-block', color: '#fff', transformOrigin: '50% 100%',
                transform: `rotateX(${interpolate(s, [0, 1], [-100, 0])}deg) translateY(${interpolate(s, [0, 1], [80, 0])}px)`,
                opacity: interpolate(f - 66 - i * 4, [0, 5], [0, 1], clamp), textShadow: '0 0 80px rgba(120,140,255,.7)'}}>{c}</span>;
            })}
          </div>
          <div style={{position: 'relative', marginTop: 10, padding: '18px 56px 20px', fontFamily: DISPLAY, fontWeight: 850, fontStretch: '118%', fontSize: 96, color: '#fff', letterSpacing: '.18em'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: `linear-gradient(120deg, #ff1838, ${RED} 55%, #b8001f)`,
              clipPath: `inset(0 ${interpolate(f, [86, 104], [100, 0], {...clamp, easing: Easing.inOut(Easing.cubic)})}% 0 0)`, boxShadow: '0 40px 90px -30px rgba(230,0,40,.8)'}} />
            <span style={{position: 'relative', opacity: interpolate(f, [96, 108], [0, 1], clamp)}}>STATION</span>
          </div>
          <div style={{position: 'absolute', top: 860, fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: '.28em', color: PAPER,
            opacity: interpolate(f, [112, 126], [0, 1], clamp), transform: `translateY(${interpolate(f, [112, 130], [24, 0], {...clamp, easing: eOut})}px)`}}>
            SCHOOL OF SCIENCE, ENGINEERING &amp; TECHNOLOGY
          </div>
        </AbsoluteFill>
        <Flare at={104} y={640} color="255,220,150" />
      </AbsoluteFill>

      <AbsoluteFill style={{background: '#fff', opacity: flash, zIndex: 40}} />
      <Vignette />
      <Grain />
      <Letterbox openAt={D} />
      <AbsoluteFill style={{background: NAVY, opacity: interpolate(f, [D - 12, D], [0, 1], clamp), zIndex: 61}} />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={170} fps={30} width={1920} height={1080} />
    <Composition id="Explore" component={Bumper} durationInFrames={120} fps={30} width={1920} height={1080}
      defaultProps={{part: 'PART 01', word: 'EXPLORE', sub: 'Mini quiz with RMIT Students', accent: RED, ink: '#fff', seed: 'ex'}} />
    <Composition id="Connect" component={Bumper} durationInFrames={120} fps={30} width={1920} height={1080}
      defaultProps={{part: 'PART 02', word: 'CONNECT', sub: 'Relay challenge · Who knows SSET best?', accent: YEL, ink: NAVY, seed: 'co'}} />
    <Composition id="Experience" component={Bumper} durationInFrames={120} fps={30} width={1920} height={1080}
      defaultProps={{part: 'PART 03', word: 'EXPERIENCE', sub: 'Become an RMIT student in 30 mins', accent: RED, ink: '#fff', seed: 'xp'}} />
    <Composition id="Countdown" component={Bumper} durationInFrames={120} fps={30} width={1920} height={1080}
      defaultProps={{part: 'BUILD TIME', word: 'TICK TOCK', sub: 'Pick your timer · Ready, set, build!', accent: YEL, ink: NAVY, seed: 'tt'}} />
  </>
);

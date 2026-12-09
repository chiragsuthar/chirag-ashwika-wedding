import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent as RPointerEvent } from "react";
import { WEDDING_UTC } from "../data";
import { STAMPS } from "../copy";
import { useI18n } from "../i18n";
import { burst, dhishoom, vibrate } from "../fx";
import { Bulbs, photo } from "./ui";

function starPolygon(points: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : 1, a = (Math.PI * i) / points - Math.PI / 2;
    pts.push(`${(50 + 50 * r * Math.cos(a)).toFixed(2)}% ${(50 + 50 * r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${pts.join(",")})`;
}
const STAR_A = starPolygon(22, 0.86), STAR_B = starPolygon(16, 0.9);

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  let s = Math.max(0, Math.floor((WEDDING_UTC - now) / 1000));
  const D = Math.floor(s / 86400); s %= 86400;
  const H = Math.floor(s / 3600); s %= 3600;
  return { done: WEDDING_UTC <= now, D, H, M: Math.floor(s / 60), S: s % 60 };
}

function Tile({ ch }: { ch: string }) {
  return (
    <span className="font-display relative grid h-12 w-9 place-items-center overflow-hidden rounded-lg border-2 border-ink bg-cream text-2xl text-ink [perspective:300px] sm:h-20 sm:w-14 sm:text-5xl">
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-ink/25" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={ch} initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: 90, opacity: 0 }} transition={{ duration: 0.32 }}>{ch}</motion.span>
      </AnimatePresence>
    </span>
  );
}

function Countdown() {
  const { t, d } = useI18n();
  const c = useCountdown();
  const cells: [string, string][] = [[String(c.D), t("cDays")], [String(c.H).padStart(2, "0"), t("cHours")], [String(c.M).padStart(2, "0"), t("cMins")], [String(c.S).padStart(2, "0"), t("cSecs")]];
  return (
    <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
      className="relative mx-auto mt-14 max-w-3xl rounded-[26px] border-[4px] border-ink bg-night p-6 pt-8 shadow-[10px_10px_0_var(--color-ink)] sm:p-9">
      <Bulbs />
      <p className="font-display relative text-center text-lg text-yellow sm:text-2xl">🎬 {t("releasingIn")}</p>
      {c.done ? (
        <p className="font-display relative mt-4 text-center text-2xl text-paper">{t("countDone")}</p>
      ) : (
        <div className="relative mt-5 grid grid-cols-4 gap-2 sm:gap-5">
          {cells.map(([v, l]) => (
            <div key={l} className="text-center">
              <div className="flex justify-center gap-1">{Array.from(v).map((ch, i) => <Tile key={i} ch={d(ch)} />)}</div>
              <div className="mt-2 text-xs font-bold tracking-wide text-paper/80 uppercase sm:text-sm">{l}</div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

const PROPS = [
  { e: "🍿", x: "3%", y: "16%" }, { e: "🎞️", x: "91%", y: "12%" }, { e: "⭐", x: "6%", y: "64%" },
  { e: "🎬", x: "93%", y: "58%" }, { e: "✨", x: "48%", y: "6%" }, { e: "💖", x: "84%", y: "86%" },
];

export function Poster() {
  const { t, p, d, lang } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 14 }), sry = useSpring(ry, { stiffness: 120, damping: 14 });
  const [stamps, setStamps] = useState<{ id: number; i: number; x: number; y: number; r: number }[]>([]);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
  };
  const nameTap = (e: MouseEvent) => { burst(e.clientX, e.clientY, 70); vibrate(15); };
  const stamp = () => {
    setStamps((s) => [...s.slice(-3), { id: Date.now(), i: s.length % STAMPS.length, x: 6 + Math.random() * 50, y: 10 + Math.random() * 55, r: -18 + Math.random() * 36 }]);
    try { dhishoom(); } catch { /* audio blocked */ }
    vibrate(30);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sunburst" />
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,transparent_55%,var(--color-paper)_100%)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {PROPS.map((pp, i) => (
          <motion.span key={i} className="absolute text-5xl drop-shadow-[3px_3px_0_var(--color-ink)]" style={{ left: pp.x, top: pp.y }}
            animate={{ y: [0, -16, 0], rotate: [-8, 8, -8] }} transition={{ duration: 4 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}>{pp.e}</motion.span>
        ))}
      </div>

      <div className="gutter relative mx-auto max-w-6xl">
        <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={() => { rx.set(0); ry.set(0); }}
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 1400 }}
          initial={{ y: 90, opacity: 0, rotate: -4 }} animate={{ y: 0, opacity: 1, rotate: -1 }}
          transition={{ type: "spring", stiffness: 70, damping: 13, delay: 0.15 }}
          className="relative overflow-hidden rounded-[28px] border-[4px] border-ink bg-paper shadow-[12px_12px_0_var(--color-ink)]">
          <div aria-hidden className="halftone pointer-events-none absolute inset-0 opacity-70" />
          <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[20px] border-2 border-ink/40" />

          <div className="relative grid items-center gap-10 p-5 pt-9 sm:p-9 md:grid-cols-[1.15fr_.85fr] md:p-12">
            <div className="relative z-10 text-center md:text-left">
              <p className="text-xs font-extrabold tracking-[.22em] uppercase sm:text-sm">★ {t("presents")} ★</p>
              <motion.h1 initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.35, type: "spring", stiffness: 160, damping: 12 }}
                className={`mt-3 leading-[0.98] ${lang === "en" ? "font-shade text-[clamp(3rem,10.5vw,7.2rem)] text-pink" : "font-display poster-3d text-[clamp(3.3rem,12vw,7.8rem)] text-yellow"}`}>
                {t("shubh")}
              </motion.h1>
              <p className={`mt-3 text-pink ${lang === "en" ? "font-script text-[clamp(1.7rem,4vw,2.5rem)]" : "text-[clamp(1.2rem,3.2vw,1.7rem)] font-extrabold italic"}`}>{t("tagline")}</p>
              <p className="mt-6 text-sm font-extrabold tracking-[.3em] text-ink/70 uppercase">{t("starring")}</p>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 md:justify-start">
                <motion.button type="button" onClick={nameTap} initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 12 }} whileHover={{ scale: 1.05, rotate: -2 }} whileTap={{ scaleX: 1.2, scaleY: 0.85 }}
                  className="font-display poster-3d cursor-pointer text-[clamp(2.4rem,7.5vw,5rem)] leading-tight text-teal">{t("groom")}</motion.button>
                <motion.span aria-hidden animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 0.9, repeat: Infinity }} className="text-[clamp(2rem,5vw,3.2rem)] text-pink">♥</motion.span>
                <motion.button type="button" onClick={nameTap} initial={{ scale: 0, rotate: 12 }} animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 12 }} whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scaleX: 1.2, scaleY: 0.85 }}
                  className="font-display poster-3d poster-3d-yellow cursor-pointer text-[clamp(2.4rem,7.5vw,5rem)] leading-tight text-pink">{t("bride")}</motion.button>
              </div>
              <p className="mt-1 text-xs font-semibold text-ink/60">{t("tapNames")}</p>
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, type: "spring" }}
                className="font-display mt-6 inline-block -rotate-2 border-[3px] border-ink bg-yellow px-4 py-2 text-[clamp(1rem,2.6vw,1.3rem)] shadow-[4px_4px_0_var(--color-ink)]">
                {t("release")}
              </motion.div>
              <p className="mt-3 font-bold">📍 {t("heroPlace")}</p>
            </div>

            <div className="relative mx-auto w-[min(390px,78vw)]">
              <motion.div aria-hidden className="absolute -inset-[11%] bg-pink" style={{ clipPath: STAR_A }} animate={{ rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }} />
              <motion.div aria-hidden className="absolute -inset-[5%] bg-yellow" style={{ clipPath: STAR_B }} animate={{ rotate: -360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} />
              <motion.div initial={{ scale: 0.6, opacity: 0, rotate: 8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 120, damping: 12 }}
                className="relative overflow-hidden rounded-full border-[5px] border-ink bg-ink shadow-[8px_8px_0_var(--color-ink)]">
                <img src={photo("couple-portrait")} alt="Chirag and Aashvika" className="aspect-square w-full object-cover object-[50%_18%] saturate-[1.12]" />
                <div aria-hidden className="halftone pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply" />
              </motion.div>
              <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -12 }} transition={{ delay: 1.3, type: "spring" }}
                className="absolute -top-4 -left-4 grid h-24 w-24 place-items-center rounded-full border-[3px] border-ink bg-cream text-center shadow-[4px_4px_0_var(--color-ink)] sm:h-28 sm:w-28">
                <div><p className="font-sign text-4xl leading-none text-red">U</p><p className="px-1 text-[10px] leading-tight font-extrabold uppercase">{t("rating")}</p></div>
              </motion.div>
              <motion.button type="button" onClick={stamp} whileTap={{ scale: 0.9, rotate: 14 }}
                className="btn btn-paper btn-sm absolute -right-3 -bottom-3 rotate-6">🔖 {t("stampIt")}</motion.button>
            </div>
          </div>

          <p className="relative border-t-[3px] border-ink bg-ink px-4 py-3 text-center text-[11px] font-bold tracking-[.16em] text-paper/90 uppercase sm:text-xs">{t("billing")}</p>
          <AnimatePresence>
            {stamps.map((s) => (
              <motion.div key={s.id} className="stamp" style={{ left: `${s.x}%`, top: `${s.y}%` }}
                initial={{ scale: 2.6, opacity: 0, rotate: s.r }} animate={{ scale: 1, opacity: 0.88, rotate: s.r }} exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 18 }}>{p(STAMPS[s.i])}</motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Countdown />
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#trailer" className="btn btn-pink">▶ {t("watchTrailer")}</a>
        </div>
        <p className="sr-only">{d("24·01·2027")}</p>
      </div>
    </section>
  );
}

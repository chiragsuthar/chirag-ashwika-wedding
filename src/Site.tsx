import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "motion/react";
import QRCode from "qrcode";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import {
  BLESSINGS, DAYS, EVENTS, HOME_MAPS_URL, LANGS, MANTRAS, MAPS_URL, PHONE_DISPLAY, PHONE_WA, WEDDING_UTC,
  evStart, fmtTime, gcalUrl, rsvpMessage,
} from "./data";
import { useI18n } from "./i18n";
import { musicSnapshot, startMusic, stopMusic, subscribeMusic } from "./music";
import { burst, chime, hearts, shower, vibrate } from "./fx";

const asset = (dir: string, n: string) => `${import.meta.env.BASE_URL}${dir}/${n}.webp`;

/** Gold line art (from the card) recoloured with a CSS mask. */
function Art({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden className={`tint inline-block ${className}`} style={{ "--img": `url("${new URL(asset("art", name), document.baseURI).href}")` } as CSSProperties} />;
}

function Divider() {
  return (
    <div aria-hidden className="mx-auto my-6 flex max-w-[220px] items-center gap-3 text-gold">
      <span className="h-px flex-1 bg-gold/60" />
      <svg viewBox="0 0 48 24" className="h-6 w-12" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M24 3c3.2 4.2 3.2 9.6 0 15-3.2-5.4-3.2-10.8 0-15z" fill="currentColor" fillOpacity=".15" />
        <path d="M24 18c-4.5-1-9-4.2-11-9.4 5.2.2 9.2 3.4 11 9.4z" /><path d="M24 18c4.5-1 9-4.2 11-9.4-5.2.2-9.2 3.4-11 9.4z" />
        <path d="M24 18c-6.4 1.2-12.6.2-17.6-3 6.2-2.2 12.4-1.2 17.6 3z" /><path d="M24 18c6.4 1.2 12.6.2 17.6-3-6.2-2.2-12.4-1.2-17.6 3z" />
        <circle cx="24" cy="21.5" r="1.3" fill="currentColor" stroke="none" />
      </svg>
      <span className="h-px flex-1 bg-gold/60" />
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay }} className={className}>{children}</motion.div>
  );
}

function Title({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="text-center">
      <p className="kicker">{kicker}</p>
      <h2 className="font-display mt-3 text-[clamp(2rem,5.5vw,3.2rem)] leading-tight font-medium text-rose">{title}</h2>
      <Divider />
    </Reveal>
  );
}

/** A fine gold mandala, drawn as rings of petals. */
function Mandala({ className = "" }: { className?: string }) {
  const rings = [{ n: 12, r: 40, l: 22, w: 10 }, { n: 18, r: 66, l: 22, w: 9 }, { n: 24, r: 90, l: 18, w: 7 }, { n: 36, r: 110, l: 12, w: 5 }];
  return (
    <svg viewBox="-128 -128 256 256" aria-hidden className={className} fill="none" stroke="#b08a4a" strokeWidth=".9">
      <circle r="22" /><circle r="15" strokeDasharray="2 3" />
      {rings.map((g, k) => (
        <g key={k}>
          {Array.from({ length: g.n }, (_, i) => {
            const a = (360 / g.n) * i + (k % 2 ? 180 / g.n : 0), y0 = -g.r + g.l / 2, y1 = -g.r - g.l / 2;
            return <path key={i} transform={`rotate(${a})`} d={`M0 ${y0} C ${g.w} ${y0 - 4}, ${g.w} ${y1 + 4}, 0 ${y1} C ${-g.w} ${y1 + 4}, ${-g.w} ${y0 - 4}, 0 ${y0} Z`} />;
          })}
          <circle r={g.r + g.l / 2 + 3} strokeOpacity=".5" />
        </g>
      ))}
      {Array.from({ length: 48 }, (_, i) => <circle key={i} transform={`rotate(${i * 7.5}) translate(0 -123)`} r="1.4" fill="#b08a4a" stroke="none" />)}
    </svg>
  );
}

/** Toran: a garland of mango leaves and marigolds, hung at the door for auspicious days. */
function Toran() {
  const W = 1200, n = 15;
  const pts = Array.from({ length: n }, (_, i) => { const x = (i + 0.5) * (W / n); return { x, y: 18 + Math.sin((i / (n - 1)) * Math.PI) * 26 }; });
  return (
    <svg viewBox={`0 0 ${W} 130`} preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 w-full sm:h-28">
      <path d={`M0 14 Q${W / 2} 58 ${W} 14`} fill="none" stroke="#b08a4a" strokeWidth="2" />
      {pts.map((p, i) => (
        <g key={i} className="toran-sway" style={{ animationDelay: `${(i % 5) * 0.4}s`, transformOrigin: `${p.x}px ${p.y}px` }}>
          <path d={`M${p.x} ${p.y} q-13 22 0 50 q13 -28 0 -50`} fill={i % 2 ? "#6f9a6a" : "#5c8a5c"} opacity=".85" />
          <path d={`M${p.x} ${p.y + 4} v42`} stroke="#3f6b45" strokeWidth="1" opacity=".6" />
          {i % 2 === 0 && <circle cx={p.x} cy={p.y + 58} r="7" fill="#e9a23b" />}
          {i % 2 === 0 && <circle cx={p.x} cy={p.y + 58} r="3" fill="#f6c76a" />}
        </g>
      ))}
      {pts.map((p, i) => <circle key={`m${i}`} cx={p.x} cy={p.y - 2} r="6.5" fill={i % 2 ? "#f2b84b" : "#e07b24"} />)}
    </svg>
  );
}

/** A small gold rangoli motif for card corners. */
function Rangoli({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden className={`absolute h-12 w-12 text-gold/70 ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        {[0, 45, 90].map((a) => <path key={a} transform={`rotate(${a - 45} 12 12)`} d="M12 12 C 20 4, 30 8, 34 14 C 28 18, 20 18, 12 12 Z" />)}
        <path d="M2 30 Q 18 30 30 18 Q 30 6 30 2" strokeDasharray="1 4" strokeLinecap="round" strokeWidth="2.2" />
        <circle cx="40" cy="6" r="1.8" fill="currentColor" stroke="none" /><circle cx="6" cy="40" r="1.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/* ---------------- header ---------------- */
function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language" className="flex rounded-full border border-line bg-white/70 p-1 text-sm">
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}
          className={`cursor-pointer rounded-full px-3 py-1 transition ${lang === l.code ? "bg-rose text-white" : "text-muted hover:text-ink"}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-500 ${solid ? "bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur" : ""}`}>
      <div className="gutter mx-auto flex max-w-5xl items-center justify-between py-3">
        <a href="#top" className="font-script text-3xl text-rose no-underline">C &amp; A</a>
        <LangSwitch />
      </div>
      <motion.div aria-hidden className="h-[2px] origin-left bg-gradient-to-r from-gold via-rose to-gold" style={{ scaleX }} />
    </header>
  );
}

/* ---------------- opening card ---------------- */
function Cover({ onOpen }: { onOpen: () => void }) {
  const { t, d } = useI18n();
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true); shower(2600);
    try { chime(); } catch { /* audio blocked */ }
    setTimeout(onOpen, 1300);
  };
  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-label={t("gateOpen")}>
      {(["l", "r"] as const).map((side) => (
        <motion.div key={side} className={`absolute top-0 bottom-0 w-1/2 bg-ivory ${side === "l" ? "left-0 border-r" : "right-0 border-l"} border-gold/40`}
          animate={opening ? { x: side === "l" ? "-100%" : "100%" } : { x: 0 }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}>
          <div className="bandhani absolute inset-0" />
        </motion.div>
      ))}
      <AnimatePresence>
        {!opening && (
          <motion.div exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }} className="gutter absolute inset-0 grid place-items-center text-center">
            <div>
              <Art name="ganesh" className="h-16 w-16 text-gold" />
              <p lang="gu" className="mt-4 text-2xl text-rose" style={{ fontFamily: '"Noto Serif Gujarati", serif' }}>ભલે પધાર્યા</p>
              <p className="font-display mt-3 text-[clamp(2rem,8vw,3rem)] font-medium text-rose">{t("groom")} <span className="text-gold">&amp;</span> {t("bride")}</p>
              <p className="mt-1 text-muted">{d("23 – 24")} · {t("month")}</p>
              <p className="mt-1 text-sm text-muted">{t("gateSub")}</p>
              <div className="mt-6 flex justify-center"><LangSwitch /></div>
              <motion.button type="button" onClick={open} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                animate={{ boxShadow: ["0 0 0 0 rgba(168,69,95,.35)", "0 0 0 16px rgba(168,69,95,0)"] }} transition={{ duration: 1.8, repeat: Infinity }}
                className="font-display mx-auto mt-8 grid h-32 w-32 cursor-pointer place-items-center rounded-full border-2 border-gold bg-rose p-4 text-lg leading-tight text-white">
                {t("gateOpen")}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- opening ---------------- */
const PETALS = Array.from({ length: 14 }, (_, i) => ({ left: `${(i * 37) % 100}%`, delay: `${(i * 1.3) % 11}s`, dur: `${11 + (i % 5) * 2}s`, scale: 0.7 + (i % 4) * 0.15 }));

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  let s = Math.max(0, Math.floor((WEDDING_UTC - now) / 1000));
  const D = Math.floor(s / 86400); s %= 86400;
  const H = Math.floor(s / 3600); s %= 3600;
  return { done: WEDDING_UTC <= now, D, H, M: Math.floor(s / 60), S: s % 60 };
}

function Flip({ v }: { v: string }) {
  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={v} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>{v}</motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Arched photo that tilts with the mouse; double-tap sends hearts. */
function TiltPhoto() {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 120, damping: 14 }), sy = useSpring(ry, { stiffness: 120, damping: 14 });
  const last = useRef(0);
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const tap = (e: MouseEvent) => { const now = Date.now(); if (now - last.current < 330) { hearts(e.clientX, e.clientY); vibrate(15); } last.current = now; };
  return (
    <motion.div onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }} onClick={tap}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }} className="relative cursor-pointer">
      <div aria-hidden className="absolute -inset-3 rounded-t-full rounded-b-[28px] border border-gold/60" />
      <img src={asset("photos", "couple-traditional")} alt="Chirag and Ashwika" draggable={false} className="relative aspect-[3/4] w-full rounded-t-full rounded-b-[22px] object-cover object-[50%_15%] shadow-[0_30px_60px_-30px_rgba(59,43,48,.5)] select-none" />
    </motion.div>
  );
}

function Hero() {
  const { t, d, lang } = useI18n();
  const c = useCountdown();
  const pad = (n: number) => d(String(n).padStart(2, "0"));
  const nameCls = lang === "en" ? "font-script text-[clamp(3.6rem,13vw,6.5rem)] leading-[1.05]" : "font-display text-[clamp(2.8rem,10vw,5rem)] leading-[1.25] font-medium";
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20">
      <button type="button" aria-label="Toran" onClick={() => { shower(1500); try { chime(); } catch { /* audio blocked */ } }}
        className="absolute inset-x-0 top-[calc(56px+env(safe-area-inset-top))] z-[2] h-20 cursor-pointer sm:h-28"><Toran /></button>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {PETALS.map((p, i) => <span key={i} className="petal" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, scale: String(p.scale) }} />)}
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-[85%] rounded-full bg-[#f6d3d9] opacity-70 blur-3xl" />
        <div className="absolute top-0 left-1/2 h-[480px] w-[480px] -translate-x-[15%] rounded-full bg-[#fbe2c6] opacity-70 blur-3xl" />
        <div className="absolute top-[520px] left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#f4dcd2] opacity-60 blur-3xl" />
      </div>
      <div className="gutter relative mx-auto max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="pt-16 sm:pt-20">
          <Art name="ganesh" className="h-16 w-16 text-gold" />
          <p className="mt-2 text-sm text-muted">{t("mantra")}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }} className="mt-8">
          <p lang="gu" className="text-2xl text-rose" style={{ fontFamily: '"Noto Serif Gujarati", serif' }}>ભલે પધાર્યા</p>
          {t("welcome") && <p className="text-xs text-muted">{t("welcome")}</p>}
          <p className="kicker mt-4">{t("shubh")}</p>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2 }} className="relative isolate mt-4 text-rose">
          <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[min(540px,118vw)] -translate-x-1/2 -translate-y-1/2 opacity-25">
            <Mandala className="mandala-spin w-full" />
          </div>
          <motion.button type="button" onClick={(e) => burst(e.clientX, e.clientY, 60)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className={`shimmer block w-full cursor-pointer ${nameCls}`}>{t("groom")}</motion.button>
          <span className="font-display my-1 block text-2xl text-gold italic">&amp;</span>
          <motion.button type="button" onClick={(e) => burst(e.clientX, e.clientY, 60)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className={`shimmer block w-full cursor-pointer ${nameCls}`}>{t("bride")}</motion.button>
        </motion.h1>
        <p className="mt-2 text-xs text-muted">✿ {t("tapNames")} ✿</p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}>
          <Divider />
          <div className="mx-auto grid max-w-md grid-cols-2 divide-x divide-line">
            {([[23, "sat", "day1Note"], [24, "sun", "day2Note"]] as const).map(([n, w, note]) => (
              <div key={n} className="px-3">
                <p className="text-sm text-muted">{t(w)}</p>
                <p className="font-display text-[clamp(2.8rem,10vw,3.6rem)] leading-tight text-rose">{d(n)}</p>
                <p className="text-sm text-ink">{t("month")}</p>
                <p className="mt-1 text-xs text-gold">{t(note)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted">{t("heroPlace")}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.2 }} className="relative mx-auto mt-12 w-[min(340px,80vw)]">
          <TiltPhoto />
        </motion.div>

        <Reveal className="mt-14">
          <p className="kicker">{t("countLabel")}</p>
          {c.done ? (
            <p className="font-display mt-4 text-2xl text-rose">{t("countDone")}</p>
          ) : (
            <div className="mx-auto mt-5 grid max-w-md grid-cols-4 divide-x divide-line">
              {([[d(c.D), t("cDays")], [pad(c.H), t("cHours")], [pad(c.M), t("cMins")], [pad(c.S), t("cSecs")]] as const).map(([v, l]) => (
                <div key={l} className="px-2">
                  <div className="font-display text-[clamp(1.8rem,7vw,2.8rem)] leading-none text-ink tabular-nums"><Flip v={v} /></div>
                  <div className="mt-2 text-xs text-muted">{l}</div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- invitation ---------------- */
function Invitation() {
  const { t, p } = useI18n();
  const name = (k: "groom" | "bride") => `${t("chi")} ${t(k)}`.trim();
  return (
    <section id="invite" className="gutter py-20">
      <Reveal className="arch double-gold relative mx-auto max-w-3xl rounded-b-[28px] bg-white/80 px-6 pt-24 pb-14 text-center sm:px-14">
        <Art name="ganesh" className="absolute top-8 left-1/2 h-12 w-12 -translate-x-1/2 text-gold" />
        <Rangoli className="bottom-4 left-4 -scale-y-100" /><Rangoli className="right-4 bottom-4 -scale-100" />
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-muted">{MANTRAS.map((m) => `॥ ${p(m)} ॥`).join("  ")}</p>
        <h2 className="font-display mt-6 text-[clamp(1.8rem,5vw,2.6rem)] font-medium text-rose"><span className="text-gold">卐</span> {t("letterTitle")} <span className="text-gold">卐</span></h2>
        <Divider />
        <p className="font-display text-lg">{t("dear")}</p>
        <p className="mx-auto mt-4 max-w-[60ch] text-muted">{t("p1")}</p>
        <p className="mt-5 text-muted">{t("groomFrom")}</p>
        <p className="font-medium">{t("groomParents")}</p>
        <p className="font-display mt-6 text-3xl font-medium text-rose sm:text-4xl">{name("groom")}</p>
        <p className="font-display my-2 text-gold italic">{t("weds")}</p>
        <p className="font-display mb-6 text-3xl font-medium text-rose sm:text-4xl">{name("bride")}</p>
        <p className="text-muted">{t("brideFrom")}</p>
        <p className="font-medium">{t("brideParents")}</p>
        <p className="mx-auto mt-6 max-w-[60ch] text-muted">{t("p2")}</p>
      </Reveal>
    </section>
  );
}

/* ---------------- photo glimpse ---------------- */
const PHOTOS = [
  { name: "couple-mirror", rot: -6, pos: "50% 30%" },
  { name: "couple-collage", rot: 0, pos: "50% 45%" },
  { name: "couple-painting", rot: 6, pos: "50% 35%" },
];

function Gallery() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i! + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i! + PHOTOS.length - 1) % PHOTOS.length);
    };
    addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <section className="gutter overflow-hidden py-20">
      <Title kicker={t("galleryKicker")} title={t("galleryTitle")} />
      <div className="mx-auto flex max-w-4xl items-center justify-center">
        {PHOTOS.map((ph, i) => (
          <motion.button key={ph.name} type="button" onClick={() => setOpen(i)} aria-label={`${t("galleryTitle")} ${i + 1}`}
            initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: ph.rot }} viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 * i, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ rotate: 0, scale: 1.06, zIndex: 20, y: -10 }} whileTap={{ scale: 0.97 }}
            className={`relative cursor-pointer bg-white p-2 pb-8 shadow-[0_24px_50px_-24px_rgba(59,43,48,.55)] sm:p-3 sm:pb-12 ${i === 1 ? "z-10 w-[40%] max-w-[300px]" : "w-[34%] max-w-[250px]"} ${i === 0 ? "-mr-6 sm:-mr-10" : i === 2 ? "-ml-6 sm:-ml-10" : ""}`}>
            <img src={asset("photos", ph.name)} alt="Chirag and Ashwika" loading="lazy" draggable={false}
              className="aspect-[3/4] w-full object-cover select-none" style={{ objectPosition: ph.pos }} />
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 rotate-[-4deg] bg-gold/25" />
          </motion.button>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted">{t("galleryHint")}</p>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-ink/85 p-4 backdrop-blur-sm" role="dialog" aria-modal>
            <motion.img key={open} src={asset("photos", PHOTOS[open].name)} alt="Chirag and Ashwika"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.35 }}
              onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % PHOTOS.length); }}
              className="max-h-[85vh] max-w-full cursor-pointer rounded-xl border-4 border-white object-contain shadow-2xl" />
            <div className="absolute bottom-6 flex gap-2">
              {PHOTOS.map((_, i) => <span key={i} className={`h-2 w-2 rounded-full ${i === open ? "bg-white" : "bg-white/40"}`} />)}
            </div>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute top-4 right-4 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/15 text-2xl text-white">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- events ---------------- */
function Events() {
  const { t, p, d, lang } = useI18n();
  const now = Date.now();
  const [day, setDay] = useState<1 | 2>(now > evStart(EVENTS[4]).getTime() ? 2 : 1);
  const next = EVENTS.find((e) => evStart(e).getTime() + e.dur * 60000 > now);
  return (
    <section id="events" className="bandhani relative py-20">
      <div aria-hidden className="bandhani-strip absolute inset-x-0 top-0" />
      <div aria-hidden className="bandhani-strip absolute inset-x-0 bottom-0" />
      <div className="gutter mx-auto max-w-3xl">
        <Title kicker={t("eventsKicker")} title={t("eventsTitle")} />
        <div role="tablist" className="mx-auto flex w-fit rounded-full border border-line bg-white/80 p-1">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" role="tab" aria-selected={day === n} onClick={() => setDay(n)}
              className={`relative cursor-pointer rounded-full px-5 py-2 transition-colors sm:px-7 ${day === n ? "text-white" : "text-muted hover:text-ink"}`}>
              {day === n && <motion.span layoutId="daytab" className="absolute inset-0 rounded-full bg-rose" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{t(n === 1 ? "sat" : "sun")} · {d(n === 1 ? 23 : 24)}</span>
            </button>
          ))}
        </div>
        <p className="font-display mt-6 text-center text-lg text-gold">{p(DAYS[day].full)}</p>
        <AnimatePresence mode="wait">
          <motion.ul key={day} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}
            className="relative mt-8">
            <span aria-hidden className="absolute top-3 bottom-3 left-[88px] w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0 sm:left-[150px]" />
            {EVENTS.filter((e) => e.day === day).map((e, i) => {
              const title = p(e.t), isNext = e === next;
              return (
                <motion.li key={e.t[2]} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i }}
                  className="relative grid grid-cols-[76px_1fr] gap-6 py-3 sm:grid-cols-[138px_1fr]">
                  <p className="font-display pt-4 text-right text-sm leading-snug text-rose sm:text-lg">{fmtTime(e.h, e.m, lang)}</p>
                  <span aria-hidden className={`absolute top-[26px] left-[82px] h-3 w-3 rounded-full ring-4 ring-[#fbefe9] sm:left-[144px] ${isNext ? "bg-rose" : "bg-gold"}`} />
                  {isNext && <motion.span aria-hidden className="absolute top-[26px] left-[82px] h-3 w-3 rounded-full bg-rose sm:left-[144px]" animate={{ scale: [1, 2.6], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />}
                  <div className={`rounded-2xl border bg-white/90 p-4 shadow-[0_14px_30px_-24px_rgba(59,43,48,.5)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(168,69,95,.45)] sm:p-5 ${isNext ? "border-rose/40" : "border-line"}`}>
                    <p className="font-display flex flex-wrap items-center gap-2 text-xl font-medium">
                      {title}
                      {isNext && <span className="rounded-full bg-gold px-2.5 py-0.5 font-sans text-xs text-white">{t("next")}</span>}
                    </p>
                    <p className="text-muted">{p(e.x)}</p>
                    {e.more && <ul className="mt-2 text-sm text-muted">{e.more.map((r) => <li key={r[2]}>{p(r)}</li>)}</ul>}
                    <a href={gcalUrl(`${title} · ${t("groom")} & ${t("bride")}`, evStart(e), e.dur, e.loc, p(e.x))} target="_blank" rel="noopener"
                      className="mt-2 inline-block text-sm text-gold underline decoration-gold/40 underline-offset-4 hover:text-rose">+ {t("addCal")}</a>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------------- addresses with QR codes ---------------- */
function QR({ url, label }: { url: string; label: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#3b2b30", light: "#ffffff" } }).then(setSvg).catch(() => setSvg(""));
  }, [url]);
  return (
    <div role="img" aria-label={label}
      className="mx-auto h-44 w-44 rounded-2xl border border-line bg-white p-2.5 shadow-[0_16px_40px_-28px_rgba(59,43,48,.6)] [&_svg]:h-full [&_svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }} />
  );
}

function Venue() {
  const { t } = useI18n();
  const places = [
    { label: t("venueLabel"), name: t("venueName"), addr: t("venueAddr"), url: MAPS_URL, art: "garba", note: t("jaanLine") },
    { label: t("homeLabel"), name: t("host1"), addr: t("hostAddr"), url: HOME_MAPS_URL, art: "namaste", note: "" },
  ];
  return (
    <section id="venue" className="gutter py-20 text-center">
      <Title kicker={t("addrKicker")} title={t("addrTitle")} />
      <p className="-mt-2 mb-10 text-sm text-muted">{t("scanHint")}</p>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        {places.map((pl, i) => (
          <Reveal key={pl.url} delay={i * 0.12} className="arch double-gold flex flex-col items-center rounded-b-[28px] bg-white/85 px-6 pt-16 pb-10">
            <Art name={pl.art} className="h-14 w-14 text-rose-soft" />
            <p className="kicker mt-4">{pl.label}</p>
            <p className="font-display mt-2 text-2xl font-medium text-rose">{pl.name}</p>
            <p className="mt-2 max-w-xs text-sm text-muted">{pl.addr}</p>
            <div className="mt-6"><QR url={pl.url} label={`QR: ${pl.name}`} /></div>
            <a href={pl.url} target="_blank" rel="noopener" className="btn btn-line mt-6">{t("openMaps")}</a>
            {pl.note && <p className="mt-5 max-w-xs text-xs text-muted">{pl.note}</p>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- RSVP ---------------- */
function Rsvp() {
  const { t, p, d, lang } = useI18n();
  const [name, setName] = useState("");
  const [yes, setYes] = useState(true);
  const [n, setN] = useState(2);
  const [d1, setD1] = useState(true);
  const [d2, setD2] = useState(true);
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const text = rsvpMessage(lang, name, n, d1, d2, msg, yes);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setNote(t("copied")); } catch { setNote(t("copyFail")); }
    setTimeout(() => setNote(null), 2000);
  };
  return (
    <section id="rsvp" className="gutter py-20">
      <Title kicker={t("rsvpKicker")} title={t("rsvpTitle")} />
      <Reveal className="double-gold mx-auto grid max-w-2xl gap-5 rounded-[28px] bg-white/85 p-7 sm:p-11">
        <label className="grid gap-2 text-sm text-muted">{t("fName")}
          <input id="rsvp-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <div className="grid gap-2 text-sm text-muted">{t("fAttend")}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="option" aria-pressed={yes} onClick={() => setYes(true)}>{t("attendYes")}</button>
            <button type="button" className="option" aria-pressed={!yes} onClick={() => setYes(false)}>{t("attendNo")}</button>
          </div>
        </div>
        {yes && (
          <>
            <div className="grid gap-2 text-sm text-muted">{t("fGuests")}
              <div className="flex w-fit items-center rounded-full border border-line bg-white">
                <button type="button" aria-label="−" className="h-10 w-10 cursor-pointer text-lg text-ink" onClick={() => setN((v) => Math.max(1, v - 1))}>−</button>
                <span className="w-8 text-center text-base text-ink tabular-nums">{d(n)}</span>
                <button type="button" aria-label="+" className="h-10 w-10 cursor-pointer text-lg text-ink" onClick={() => setN((v) => Math.min(30, v + 1))}>+</button>
              </div>
            </div>
            <div className="grid gap-2 text-sm text-muted">{t("fDays")}
              <div className="flex flex-wrap gap-2">
                <button type="button" className="option" aria-pressed={d1} onClick={() => setD1(!d1)}>{t("day1Opt")}</button>
                <button type="button" className="option" aria-pressed={d2} onClick={() => setD2(!d2)}>{t("day2Opt")}</button>
              </div>
            </div>
          </>
        )}
        <label className="grid gap-2 text-sm text-muted">{t("fMsg")}
          <div className="flex flex-wrap gap-2">
            {BLESSINGS.map((b) => <button key={b[2]} type="button" className="option !text-xs" onClick={() => setMsg(p(b))}>{p(b)}</button>)}
          </div>
          <textarea id="rsvp-msg" className="field min-h-24" value={msg} onChange={(e) => setMsg(e.target.value)} />
        </label>
        <div className="rounded-2xl bg-blush/70 p-4 text-sm whitespace-pre-wrap text-ink">{text}</div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener" onClick={() => shower(1500)} className="btn btn-rose">{t("sendWa")}</a>
          <button type="button" onClick={copy} className="btn btn-line">{t("copyMsg")}</button>
          {note && <span className="text-sm text-rose">{note}</span>}
        </div>
        <p className="text-xs text-muted">{t("waNote")}</p>
      </Reveal>
    </section>
  );
}

/* ---------------- footer & music ---------------- */
function Footer() {
  const { t, d } = useI18n();
  const goldText = "text-[#ecd39a]";
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#8f364e] to-[#5e1f31] pt-32 pb-16 text-center text-ivory">
      <div aria-hidden className="bandhani-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-0 h-20 sm:h-28"><Toran /></div>
      <div className="gutter relative">
        <Art name="mono" className={`h-24 w-24 ${goldText}`} />
        <p className={`mt-6 text-sm tracking-[.2em] uppercase ${goldText}`}>{t("hostTitle")}</p>
        <p className="font-display mt-3 text-xl">{t("host1")}</p>
        <p className="font-display text-xl">{t("host2")}</p>
        <p className="font-display text-xl">{t("host3")}</p>
        <p className="mx-auto mt-4 max-w-md text-sm text-ivory/75">{t("hostAddr")}</p>
        <p className="mt-3">{t("mobile")} <a href={`tel:+91${PHONE_DISPLAY.replace(/\s/g, "")}`} className={`${goldText} no-underline`}>{d(PHONE_DISPLAY)}</a></p>
        <div aria-hidden className={`mx-auto my-8 flex max-w-[220px] items-center gap-3 ${goldText}`}><span className="h-px flex-1 bg-current opacity-50" />✦<span className="h-px flex-1 bg-current opacity-50" /></div>
        <p className={`font-script text-4xl ${goldText}`}>Chirag &amp; Ashwika</p>
      </div>
    </footer>
  );
}

function MusicButton() {
  const { t } = useI18n();
  const st = useSyncExternalStore(subscribeMusic, musicSnapshot);
  return (
    <button type="button" onClick={() => (st.on ? stopMusic() : startMusic(0))} aria-pressed={st.on} aria-label={st.on ? t("musicOn") : t("musicOff")}
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-gold/60 bg-white/90 text-rose shadow-[0_10px_30px_-12px_rgba(59,43,48,.5)] backdrop-blur">
      {st.on ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2].map((i) => <motion.span key={i} className="w-[3px] rounded-full bg-rose" animate={{ height: ["30%", "100%", "40%", "80%", "30%"] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />)}
        </span>
      ) : <span aria-hidden>♪</span>}
    </button>
  );
}

function seen() { try { return sessionStorage.getItem("sv-open") === "1"; } catch { return false; } }

export function Site() {
  const [open, setOpen] = useState(seen);
  useEffect(() => { document.body.style.overflow = open ? "" : "hidden"; }, [open]);
  const onOpen = () => { try { sessionStorage.setItem("sv-open", "1"); } catch { /* ignore */ } setOpen(true); };
  return (
    <>
      {!open && <Cover onOpen={onOpen} />}
      <Header />
      <main>
        <Hero />
        <Invitation />
        <Gallery />
        <Events />
        <Venue />
        <Rsvp />
      </main>
      <Footer />
      <MusicButton />
    </>
  );
}

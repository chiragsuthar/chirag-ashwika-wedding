import { motion } from "motion/react";
import QRCode from "qrcode";
import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  BLESSINGS, DAYS, EVENTS, HOME_MAPS_URL, LANGS, MANTRAS, MAPS_URL, PHONE_DISPLAY, PHONE_WA, WEDDING_UTC,
  evStart, fmtTime, gcalUrl, rsvpMessage,
} from "./data";
import { useI18n } from "./i18n";
import { musicSnapshot, startMusic, stopMusic, subscribeMusic } from "./music";

const asset = (dir: string, n: string) => `${import.meta.env.BASE_URL}${dir}/${n}.webp`;

/** Gold line art (from the card) recoloured with a CSS mask. */
function Art({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden className={`tint inline-block ${className}`} style={{ "--img": `url("${new URL(asset("art", name), document.baseURI).href}")` } as CSSProperties} />;
}

function Divider() {
  return (
    <div aria-hidden className="mx-auto my-6 flex max-w-[220px] items-center gap-3 text-gold">
      <span className="h-px flex-1 bg-gold/60" />
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2c1.5 4 4 6.5 8 8-4 1.5-6.5 4-8 8-1.5-4-4-6.5-8-8 4-1.5 6.5-4 8-8z" /></svg>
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
function Header() {
  const { lang, setLang } = useI18n();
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
        <div role="group" aria-label="Language" className="flex rounded-full border border-line bg-white/70 p-1 text-sm">
          {LANGS.map((l) => (
            <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}
              className={`cursor-pointer rounded-full px-3 py-1 transition ${lang === l.code ? "bg-rose text-white" : "text-muted hover:text-ink"}`}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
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

function Hero() {
  const { t, d, lang } = useI18n();
  const c = useCountdown();
  const pad = (n: number) => d(String(n).padStart(2, "0"));
  const nameCls = lang === "en" ? "font-script text-[clamp(3.6rem,13vw,6.5rem)] leading-[1.05]" : "font-display text-[clamp(2.8rem,10vw,5rem)] leading-[1.25] font-medium";
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20">
      <div className="absolute inset-x-0 top-[calc(56px+env(safe-area-inset-top))]"><Toran /></div>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {PETALS.map((p, i) => <span key={i} className="petal" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, scale: String(p.scale) }} />)}
        <div className="absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-blush),transparent)]" />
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
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2 }} className="mt-4 text-rose">
          <span className={`block ${nameCls}`}>{t("groom")}</span>
          <span className="font-display my-1 block text-2xl text-gold italic">&amp;</span>
          <span className={`block ${nameCls}`}>{t("bride")}</span>
        </motion.h1>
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
          <div aria-hidden className="absolute -inset-3 rounded-t-full rounded-b-[28px] border border-gold/60" />
          <img src={asset("photos", "couple-portrait")} alt="Chirag and Ashwika" className="relative aspect-[3/4] w-full rounded-t-full rounded-b-[22px] object-cover object-[50%_20%] shadow-[0_30px_60px_-30px_rgba(59,43,48,.5)]" />
        </motion.div>

        <Reveal className="mt-14">
          <p className="kicker">{t("countLabel")}</p>
          {c.done ? (
            <p className="font-display mt-4 text-2xl text-rose">{t("countDone")}</p>
          ) : (
            <div className="mx-auto mt-5 grid max-w-md grid-cols-4 divide-x divide-line">
              {([[d(c.D), t("cDays")], [pad(c.H), t("cHours")], [pad(c.M), t("cMins")], [pad(c.S), t("cSecs")]] as const).map(([v, l]) => (
                <div key={l} className="px-2">
                  <div className="font-display text-[clamp(1.8rem,7vw,2.8rem)] leading-none text-ink tabular-nums">{v}</div>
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
      <Reveal className="relative mx-auto max-w-3xl rounded-[28px] border border-line bg-white/70 px-6 py-14 text-center shadow-[0_30px_80px_-50px_rgba(168,69,95,.45)] sm:px-14">
        <Rangoli className="top-3 left-3" /><Rangoli className="top-3 right-3 -scale-x-100" />
        <Rangoli className="bottom-3 left-3 -scale-y-100" /><Rangoli className="right-3 bottom-3 -scale-100" />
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

/* ---------------- events ---------------- */
function Events() {
  const { t, p, lang } = useI18n();
  return (
    <section id="events" className="bandhani relative py-20">
      <div aria-hidden className="bandhani-strip absolute inset-x-0 top-0" />
      <div aria-hidden className="bandhani-strip absolute inset-x-0 bottom-0" />
      <div className="gutter mx-auto max-w-3xl">
        <Title kicker={t("eventsKicker")} title={t("eventsTitle")} />
        {([1, 2] as const).map((day) => (
          <Reveal key={day} className="mt-10">
            <p className="font-display text-center text-lg text-gold">{p(DAYS[day].full)}</p>
            <ul className="mt-6 divide-y divide-line rounded-[24px] border border-line bg-white/80">
              {EVENTS.filter((e) => e.day === day).map((e) => {
                const title = p(e.t);
                return (
                  <li key={e.t[2]} className="grid gap-1 px-5 py-5 sm:grid-cols-[150px_1fr] sm:gap-6 sm:px-8">
                    <p className="font-display text-lg text-rose">{fmtTime(e.h, e.m, lang)}</p>
                    <div>
                      <p className="font-display text-xl font-medium">{title}</p>
                      <p className="text-muted">{p(e.x)}</p>
                      {e.more && <ul className="mt-2 text-sm text-muted">{e.more.map((r) => <li key={r[2]}>{p(r)}</li>)}</ul>}
                      <a href={gcalUrl(`${title} · ${t("groom")} & ${t("bride")}`, evStart(e), e.dur, e.loc, p(e.x))} target="_blank" rel="noopener"
                        className="mt-2 inline-block text-sm text-gold underline decoration-gold/40 underline-offset-4 hover:text-rose">+ {t("addCal")}</a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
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
          <Reveal key={pl.url} delay={i * 0.12} className="flex flex-col items-center rounded-[28px] border border-line bg-white/80 px-6 py-10">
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
      <Reveal className="mx-auto grid max-w-2xl gap-5 rounded-[28px] border border-line bg-white/80 p-6 sm:p-10">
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
          <a href={`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener" className="btn btn-rose">{t("sendWa")}</a>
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
  return (
    <footer className="gutter bandhani relative py-16 text-center">
      <div aria-hidden className="bandhani-strip absolute inset-x-0 top-0" />
      <Art name="mono" className="h-24 w-24 text-gold" />
      <p className="kicker mt-6">{t("hostTitle")}</p>
      <p className="font-display mt-3 text-xl">{t("host1")}</p>
      <p className="font-display text-xl">{t("host2")}</p>
      <p className="font-display text-xl">{t("host3")}</p>
      <p className="mx-auto mt-3 max-w-md text-sm text-muted">{t("hostAddr")}</p>
      <p className="mt-3">{t("mobile")} <a href={`tel:+91${PHONE_DISPLAY.replace(/\s/g, "")}`} className="text-rose no-underline">{d(PHONE_DISPLAY)}</a></p>
      <p className="font-script mt-10 text-3xl text-rose">Chirag &amp; Ashwika</p>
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

export function Site() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Invitation />
        <Events />
        <Venue />
        <Rsvp />
      </main>
      <Footer />
      <MusicButton />
    </>
  );
}

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { Subtitles } from "./ui";

const NAV = [["trailer", "navTrailer"], ["cast", "navCast"], ["shows", "navShows"], ["intermission", "navGames"], ["make-poster", "navPoster"], ["credits", "navCredits"]] as const;

export function Topbar() {
  const { t } = useI18n();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 30);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${solid ? "border-b-[3px] border-ink bg-paper/92 backdrop-blur" : ""}`}>
      <div className="gutter mx-auto flex max-w-6xl items-center gap-3 py-2.5">
        <a href="#top" className="font-sign flex items-center gap-2 text-lg text-ink no-underline">
          <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-yellow text-xl shadow-[3px_3px_0_var(--color-ink)]">🎬</span>
          <span className="hidden sm:inline">C<span className="text-pink">♥</span>A</span>
        </a>
        <nav aria-label="Sections" className="ml-auto hidden gap-0.5 lg:flex">
          {NAV.map(([id, k]) => (
            <a key={id} href={`#${id}`} className="rounded-full px-3 py-1.5 text-sm font-bold text-ink/80 no-underline transition hover:bg-yellow hover:text-ink">{t(k)}</a>
          ))}
        </nav>
        <div className="ml-auto lg:ml-3"><Subtitles id="top" /></div>
      </div>
      <motion.div aria-hidden className="h-[6px] origin-left bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_10px,var(--color-pink)_10px_20px)]" style={{ scaleX }} />
    </header>
  );
}

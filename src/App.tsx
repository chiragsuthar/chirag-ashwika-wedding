import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { useI18n } from "./i18n";
import { WEDDING_UTC } from "./data";
import { Intro } from "./film/Intro";
import { Topbar } from "./film/Topbar";
import { Poster } from "./film/Poster";
import { Invitation } from "./film/Invitation";
import { Trailer } from "./film/Trailer";
import { Cast } from "./film/Cast";
import { Shows, Theatre } from "./film/Shows";
import { Intermission } from "./film/Intermission";
import { PosterMaker } from "./film/PosterMaker";
import { Credits, Footer } from "./film/Credits";
import { Floating } from "./film/Floating";

function seenIntro() {
  try { return sessionStorage.getItem("sv-intro") === "1"; } catch { return false; }
}

export default function App() {
  const [open, setOpen] = useState(seenIntro);
  const { t, d, lang } = useI18n();

  // smooth scrolling (skipped for reduced motion)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -76 } });
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "" : "hidden"; }, [open]);

  // browser-tab jokes
  useEffect(() => {
    const set = () => {
      if (document.hidden) { document.title = t("tabAway"); return; }
      const days = Math.ceil((WEDDING_UTC - Date.now()) / 86400000);
      document.title = days > 0 ? t("tabDays").replace("{n}", d(days)) : "Shubh Vivah · Chirag ♥ Aashvika";
    };
    set();
    document.addEventListener("visibilitychange", set);
    const iv = setInterval(set, 60000);
    return () => { document.removeEventListener("visibilitychange", set); clearInterval(iv); };
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = useCallback(() => {
    try { sessionStorage.setItem("sv-intro", "1"); } catch { /* ignore */ }
    setOpen(true);
  }, []);

  return (
    <>
      {!open && <Intro onDone={done} />}
      <Topbar />
      <main>
        <Poster />
        <Invitation />
        <Trailer />
        <Cast />
        <Shows />
        <Theatre />
        <Intermission />
        <PosterMaker />
        <Credits />
      </main>
      <Footer />
      {open && <Floating />}
    </>
  );
}

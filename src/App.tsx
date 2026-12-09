import { useEffect } from "react";
import Lenis from "lenis";
import { useI18n } from "./i18n";
import { WEDDING_UTC } from "./data";
import { Site } from "./Site";

export default function App() {
  const { t, d, lang } = useI18n();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -72 } });
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const days = Math.ceil((WEDDING_UTC - Date.now()) / 86400000);
    document.title = days > 0 ? t("tabDays").replace("{n}", d(days)) : "Chirag ♥ Aashvika";
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  return <Site />;
}

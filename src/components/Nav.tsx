import {useEffect, useRef, useState} from "react";
import {profile, sections} from "../content";
import {useActiveSection} from "../hooks";

const LINKS = [
  {id: "about", label: "About"},
  {id: "work", label: "Projects"},
  {id: "stack", label: "Stack"},
  {id: "contact", label: "Contact"},
] as const;

// Module-level so the observer isn't rebuilt on every render.
const SPY_IDS = ["top", ...sections];

export default function Nav() {
  const active = useActiveSection(SPY_IDS);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      // Write the transform directly: no React re-render on every scroll frame.
      if (progress.current) progress.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-ink/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-display text-xl tracking-wide">
          {profile.monogram}
          <span className="text-amber">.</span>
        </a>

        <ul className="flex items-center gap-1 text-sm md:gap-2">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`block rounded-md px-2.5 py-1.5 transition-colors ${
                  active === l.id ? "text-amber" : "text-muted hover:text-paper"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div
        ref={progress}
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-amber"
        style={{transform: "scaleX(0)"}}
      />
    </header>
  );
}

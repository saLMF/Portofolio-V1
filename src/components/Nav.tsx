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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div
        className={`pointer-events-auto relative mx-auto max-w-5xl overflow-hidden rounded-full transition-all duration-300 ${
          scrolled
            ? "glass-pill"
            : "border border-fog/15 bg-fog/[0.06] backdrop-blur-xl"
        }`}
      >
        <nav
          aria-label="Main"
          className="flex items-center justify-between px-4 py-2.5 md:px-6"
        >
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-paper transition hover:text-white md:text-xl"
          >
            {profile.monogram}
            <span className="text-flamingo">.</span>
          </a>

          <ul className="flex items-center gap-1 text-xs md:gap-1.5 md:text-sm">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`block rounded-full px-3 py-1.5 font-medium transition-all duration-200 ${
                      isActive
                        ? "border border-fog/30 bg-fog/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                        : "text-muted hover:bg-fog/[0.08] hover:text-paper"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {isActive && (
                        <span
                          className="size-1.5 rounded-full bg-flamingo shadow-[0_0_8px_#FF3B8D]"
                          aria-hidden
                        />
                      )}
                      {l.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          ref={progress}
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-fog/40 via-flamingo to-flamingo-soft"
          style={{transform: "scaleX(0)"}}
        />
      </div>
    </header>
  );
}

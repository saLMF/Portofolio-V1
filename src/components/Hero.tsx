import {useRef} from "react";
import type {PointerEvent} from "react";
import {Download} from "lucide-react";
import {profile} from "../content";
import Terminal from "../pages/Terminal";
import Typewriter from "./Typewriter";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  // Moves the amber spotlight under the cursor. Mouse only; touch has no hover.
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const el = ref.current;
    const {left, top} = el.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <div
        className="hero-grid absolute inset-0 -z-10"
        aria-hidden
      />
      <div
        className="hero-spot absolute inset-0 -z-10"
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-28 md:grid-cols-[1fr_1.05fr] md:gap-16 md:px-10">
        <div>
          <p
            className="enter font-mono text-sm text-amber"
            style={{animationDelay: "0ms"}}
          >
            ~/faisal — portfolio
          </p>
          <h1
            className="enter font-display mt-5 text-5xl leading-[1.05] md:text-7xl"
            style={{animationDelay: "120ms"}}
          >
            I&apos;m <span className="italic text-amber">Faisal</span>
            <br /> Maulud Fazry.
          </h1>
          <p
            className="enter mt-6 min-h-[2rem] text-xl text-muted md:text-2xl"
            style={{animationDelay: "240ms"}}
          >
            <Typewriter words={profile.roles} />
          </p>
          <div
            className="enter mt-10 flex flex-wrap gap-4"
            style={{animationDelay: "360ms"}}
          >
            <a
              href="#work"
              className="btn-primary"
            >
              See my work →
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Download CV{" "}
              <Download
                className="size-4"
                aria-hidden
              />
            </a>
          </div>
        </div>

        <div
          className="enter"
          style={{animationDelay: "300ms"}}
        >
          <Terminal />
        </div>
      </div>
    </section>
  );
}

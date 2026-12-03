import {skills, tools} from "../content";
import type {Level} from "../content";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const STEPS: Record<Level, number> = {Beginner: 1, Intermediate: 2};

export default function Stack() {
  return (
    <section id="stack" className="section">
      <SectionHeader index="03" title="Stack & tools" />

      <Reveal>
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((s) => (
            <li
              key={s.name}
              className="glass-panel-interactive rounded-2xl p-4 hover:-translate-y-0.5"
            >
              <img
                src={s.icon}
                alt=""
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="size-9 object-contain"
              />
              <p className="mt-3 font-medium text-paper">{s.name}</p>
              <div className="mt-2 flex flex-col items-start gap-1.5">
                <div className="flex gap-1.5" aria-hidden>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-4 rounded-full transition-colors ${
                        i < STEPS[s.level]
                          ? "bg-flamingo shadow-[0_0_8px_rgba(255,59,141,0.6)]"
                          : "bg-fog/20"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-muted">{s.level}</span>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={150} className="mt-14">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
          Tools
        </h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {tools.map((t) => (
            <li
              key={t.name}
              className="glass-pill flex items-center gap-3 rounded-full py-2 pl-2.5 pr-4 transition hover:border-fog/45"
            >
              <img
                src={t.icon}
                alt=""
                width={128}
                height={128}
                loading="lazy"
                className="size-7 object-contain"
              />
              <span className="text-sm font-medium text-paper">{t.name}</span>
              <span className="text-xs text-muted">{t.note}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

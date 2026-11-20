import {skills, tools} from "../content";
import type {Level} from "../content";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const STEPS: Record<Level, number> = {Beginner: 1, Intermediate: 2};

export default function Stack() {
  return (
    <section
      id="stack"
      className="section"
    >
      <SectionHeader
        index="03"
        title="Stack & tools"
      />

      <Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((s) => (
            <li
              key={s.name}
              className="rounded-xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-amber/50"
            >
              <img
                src={s.icon}
                alt=""
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="object-contain size-9"
              />
              <p className="mt-3 font-medium">{s.name}</p>
              <div className="mt-2 flex flex-col items-start gap-1.5">
                <div
                  className="flex gap-1"
                  aria-hidden
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-4 rounded-full ${i < STEPS[s.level] ? "bg-amber" : "bg-line"}`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs text-muted">{s.level}</span>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        delay={150}
        className="mt-14"
      >
        <h3 className="font-mono text-xs tracking-widest uppercase text-muted">
          Tools
        </h3>
        <ul className="flex flex-wrap gap-3 mt-4">
          {tools.map((t) => (
            <li
              key={t.name}
              className="flex items-center gap-3 py-2 pl-2 pr-4 border rounded-full border-line bg-surface"
            >
              <img
                src={t.icon}
                alt=""
                width={128}
                height={128}
                loading="lazy"
                className="object-contain size-7"
              />
              <span>{t.name}</span>
              <span className="text-xs text-muted">{t.note}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

import {profile} from "../content";
import {useCountUp, useReveal} from "../hooks";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import {Download} from "lucide-react";

function Stat({value, suffix, label}: {value: number; suffix: string; label: string}) {
  const {ref, visible} = useReveal<HTMLDivElement>();
  const n = useCountUp(value, visible);
  return (
    <div ref={ref} className="glass-panel rounded-2xl p-5">
      <p className="font-display text-4xl font-semibold tabular-nums text-flamingo drop-shadow-[0_0_16px_rgba(255,59,141,0.3)]">
        {n}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-fog/80">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader index="01" title="About me" />

      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start md:gap-16">
        <Reveal>
          <figure className="mx-auto w-full max-w-sm">
            <div className="glass-panel rounded-[28px] p-2.5">
              <img
                src="/images/Photo.webp"
                alt="Portrait of Faisal Maulud Fazry"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[20px] border border-fog/15 object-cover"
              />
            </div>
            <figcaption className="glass-pill mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-fog/85">
              <span className="size-1.5 rounded-full bg-flamingo" aria-hidden />
              {profile.major} · UNIKOM
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <div className="glass-panel rounded-[28px] p-6 md:p-8">
              <p className="text-lg leading-relaxed text-paper/95 md:text-xl">{profile.bio}</p>
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-6 grid grid-cols-2 gap-4">
            {profile.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </Reveal>

          <Reveal delay={200}>
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
              Download CV <Download className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

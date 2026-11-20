import {profile} from "../content";
import {useCountUp, useReveal} from "../hooks";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import {Download} from "lucide-react";

function Stat({value, suffix, label}: {value: number; suffix: string; label: string}) {
  const {ref, visible} = useReveal<HTMLDivElement>();
  const n = useCountUp(value, visible);
  return (
    <div ref={ref} className="rounded-xl border border-line bg-surface p-5">
      <p className="font-display text-4xl tabular-nums text-amber">
        {n}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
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
            <img
              src="/images/Photo.webp"
              alt="Portrait of Faisal Maulud Fazry"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl border border-line object-cover"
            />
            <figcaption className="mt-3 font-mono text-xs text-muted">
              {profile.major} · UNIKOM
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-xl leading-relaxed text-paper md:text-2xl">{profile.bio}</p>
          </Reveal>

          <Reveal delay={100} className="mt-10 grid grid-cols-2 gap-4">
            {profile.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </Reveal>

          <Reveal delay={200}>
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-10">
              Download CV <Download className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

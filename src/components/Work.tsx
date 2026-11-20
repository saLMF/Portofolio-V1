import {projects} from "../content";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Work() {
  return (
    <section id="work" className="section">
      <SectionHeader index="02" title="Projects" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-amber/50">
              <div className="overflow-hidden border-b border-line">
                <img
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  width={800}
                  height={418}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[800/418] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="mt-2 flex-1 text-muted">{p.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-1 text-amber underline-offset-4 hover:underline"
                >
                  Visit project <span aria-hidden>↗</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

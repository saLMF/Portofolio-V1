export default function SectionHeader({index, title}: {index: string; title: string}) {
  return (
    <header className="mb-12 flex items-baseline gap-4">
      <span className="font-mono text-sm text-amber">{index}</span>
      <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
      <span className="hidden h-px flex-1 bg-line md:block" aria-hidden />
    </header>
  );
}

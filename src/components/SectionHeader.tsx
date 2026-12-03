export default function SectionHeader({index, title}: {index: string; title: string}) {
  return (
    <header className="mb-12 flex items-center gap-4">
      <span className="glass-pill rounded-full px-3 py-1 font-mono text-xs font-medium text-flamingo">
        {index}
      </span>
      <h2 className="font-display text-4xl font-semibold tracking-tight text-paper md:text-5xl">
        {title}
      </h2>
      <span
        className="hidden h-px flex-1 bg-gradient-to-r from-fog/30 via-fog/10 to-transparent md:block"
        aria-hidden
      />
    </header>
  );
}

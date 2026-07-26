export function SectionLabel({ children }: { children: string }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-alarm">
      <span className="h-px w-6 bg-alarm" aria-hidden />
      {children}
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  lead,
  align = "left",
}: {
  label: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-4 ${alignment} max-w-2xl`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="text-balance font-display text-3xl font-semibold uppercase leading-[1.05] text-paper md:text-4xl">
        {title}
      </h2>
      {lead && <p className="text-balance text-base leading-relaxed text-mist">{lead}</p>}
    </div>
  );
}

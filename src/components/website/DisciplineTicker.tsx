const ITEMS = [
  "Web Engineering",
  "SaaS & Product Platforms",
  "AI & Workflow Automation",
  "AWS Cloud & DevOps",
  "E-commerce Dashboards",
  "Custom Software Systems",
  "Product Design",
  "Mobile Applications",
];

export function DisciplineTicker() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Core engineering disciplines"
      className="overflow-hidden border-y border-[var(--color-accent)] bg-[var(--color-accent)] py-3.5 text-white"
    >
      <div className="animate-dvct-ticker flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-10"
          >
            <span className="font-heading text-[14px] font-bold uppercase tracking-[0.08em]">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 bg-white/80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

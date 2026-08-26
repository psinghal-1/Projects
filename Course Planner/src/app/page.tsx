export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-[var(--blue)] text-sm font-bold text-white"
          >
            U
          </span>
          <span className="font-semibold tracking-tight">
            UCSC Course Planner
          </span>
        </a>
        <span className="rounded-full border border-[var(--line)] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          Architecture preview
        </span>
      </header>

      <main id="top">
        <section className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-12 lg:pb-24 lg:pt-20">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
              Built for UC Santa Cruz students
            </p>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Plan your degree without the{" "}
              <span className="relative inline-block">
                spreadsheet nightmare.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 -z-0 h-3 -rotate-1 bg-[var(--gold)]/70"
                />
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              Track requirements, understand prerequisites, and build a
              semester-by-semester plan using catalog-year-specific UCSC data.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#foundation"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--blue)] px-6 font-semibold text-white transition hover:bg-[var(--blue-dark)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]"
              >
                Explore the foundation
              </a>
              <a
                href="https://catalog.ucsc.edu/en/current/general-catalog/academic-units/baskin-engineering/computer-science-and-engineering/computer-science-bs"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--line-strong)] bg-white px-6 font-semibold transition hover:bg-[var(--paper)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]"
              >
                Review the official catalog
              </a>
            </div>
          </div>

          <aside
            aria-label="Planning system principles"
            className="relative overflow-hidden rounded-[2rem] bg-[var(--ink)] p-6 text-white shadow-[0_26px_80px_rgba(16,35,58,0.18)] sm:p-8"
          >
            <div className="absolute -right-20 -top-20 size-56 rounded-full border-[34px] border-[var(--gold)]/20" />
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
              A plan you can explain
            </p>
            <h2 className="mt-3 max-w-sm text-3xl font-semibold tracking-tight">
              Every recommendation should show its work.
            </h2>
            <div className="relative mt-8 space-y-3">
              {[
                ["Degree rule", "Catalog year attached"],
                ["Prerequisite", "Evaluated in code"],
                ["Course offering", "Unknown stays unknown"],
              ].map(([label, detail], index) => (
                <div
                  className="grid grid-cols-[2.25rem_1fr] gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  key={label}
                >
                  <span className="grid size-9 place-items-center rounded-full bg-[var(--gold)] font-bold text-[var(--ink)]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{label}</p>
                    <p className="mt-0.5 text-sm text-slate-300">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section
          id="foundation"
          aria-labelledby="foundation-heading"
          className="border-y border-[var(--line)] bg-white/65"
        >
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--blue)]">
                  Foundation first
                </p>
                <h2
                  id="foundation-heading"
                  className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
                >
                  Structured truth before features.
                </h2>
              </div>
              <p className="max-w-xl leading-7 text-[var(--muted)]">
                The initial 2026–2027 source set is selected. Academic records
                will be imported only after the schema and review workflow are
                approved.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Catalog-aware data",
                  copy: "Courses and degree rules are versioned by catalog instead of being overwritten each year.",
                },
                {
                  number: "02",
                  title: "Deterministic decisions",
                  copy: "Prerequisites, progress, conflicts, and recommendations are computed by testable domain engines.",
                },
                {
                  number: "03",
                  title: "Visible provenance",
                  copy: "Important academic facts carry an official source, verification status, and review date.",
                },
              ].map((item) => (
                <article
                  className="rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-6"
                  key={item.number}
                >
                  <p className="font-mono text-sm text-[var(--blue)]">
                    {item.number}
                  </p>
                  <h3 className="mt-8 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">
                    {item.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-7xl px-5 py-8 text-sm leading-6 text-[var(--muted)] sm:px-8 lg:px-12">
        <p>
          This is an unofficial academic planning tool. Requirements and course
          offerings may change. Always verify your final plan with UC Santa Cruz
          and your academic advisor.
        </p>
      </footer>
    </div>
  );
}

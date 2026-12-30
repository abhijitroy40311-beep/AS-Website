import type { PortfolioProject } from "@/data/portfolio";

interface ProjectMockupProps {
  type: PortfolioProject["mockupType"];
  title: string;
}

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 bg-[#050d20] px-4 py-2.5">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan/45" />
      </div>
      <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-brand-muted">
        {label}
      </div>
      <div className="w-10" aria-hidden="true" />
    </div>
  );
}

export function ProjectMockup({ type, title }: ProjectMockupProps) {
  if (type === "clinic") {
    return (
      <div
        role="img"
        aria-label={`${title} concept website interface preview`}
        className="overflow-hidden rounded-2xl border border-white/12 bg-[#041022] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        <BrowserChrome label="Concept Preview — Healthcare" />
        <div className="relative bg-gradient-to-br from-[#071e38] via-[#05152b] to-[#030b19] p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold tracking-[-0.02em] text-white">
              AURELIA<span className="text-brand-cyan">.</span>
            </span>
            <div className="flex items-center gap-3 text-[10px] text-brand-muted">
              <span>Treatments</span>
              <span>Doctors</span>
              <span className="rounded-full bg-brand-cyan/20 px-2.5 py-1 font-medium text-brand-cyan">
                Book Visit
              </span>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-cyan">
                Calm Modern Care
              </p>
              <p className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
                Confident smiles, planned clearly.
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-brand-muted">
                Clear treatment guides, transparent steps, and one-tap local
                appointment requests.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-cyan px-4 py-1.5 text-[10px] font-semibold text-brand-bg">
                Request Appointment →
              </div>
            </div>
            <div className="space-y-2 sm:col-span-5">
              {["Preventive Care", "Cosmetic Dentistry", "Emergency Visit"].map(
                (item, i) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[10px] text-white"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-[9px] text-brand-cyan">
                      0{i + 1}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "saas") {
    return (
      <div
        role="img"
        aria-label={`${title} concept SaaS dashboard interface preview`}
        className="overflow-hidden rounded-2xl border border-white/12 bg-[#040c1f] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        <BrowserChrome label="Concept Preview — B2B SaaS" />
        <div className="bg-gradient-to-br from-[#071842] via-[#050f28] to-[#030713] p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-white">
              Kinetix<span className="text-brand-blue">.</span>
            </span>
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-white/12 px-2 py-0.5 font-mono text-[9px] text-brand-muted">
                Platform
              </span>
              <span className="rounded-md bg-brand-blue px-2.5 py-0.5 text-[10px] font-medium text-white">
                Request Demo
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-12">
            <div className="rounded-xl border border-white/10 bg-[#030916]/85 p-3.5 sm:col-span-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-brand-muted">
                Workflow
              </p>
              <div className="mt-3 space-y-2">
                {["Overview", "Funnels", "SEO Audit", "Enquiries"].map((nav, i) => (
                  <div
                    key={nav}
                    className={
                      i === 1
                        ? "rounded-lg bg-brand-blue/25 px-2.5 py-1.5 text-[10px] font-medium text-brand-cyan"
                        : "px-2.5 py-1 text-[10px] text-brand-muted"
                    }
                  >
                    {nav}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#030916]/85 p-4 sm:col-span-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-brand-cyan">
                Product-Led Narrative
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                From Signal to Decision
              </p>
              <svg viewBox="0 0 240 84" className="mt-4 h-[84px] w-full" fill="none">
                <path
                  d="M8 70 C48 64, 82 52, 118 40 C154 28, 188 22, 230 12"
                  stroke="#00D9FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M8 70 C48 64, 82 52, 118 40 C154 28, 188 22, 230 12 L230 78 L8 78 Z"
                  fill="url(#saas-fill)"
                />
                <defs>
                  <linearGradient id="saas-fill" x1="120" y1="12" x2="120" y2="78" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#075BFF" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#075BFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "architecture") {
    return (
      <div
        role="img"
        aria-label={`${title} concept editorial studio preview`}
        className="overflow-hidden rounded-2xl border border-white/12 bg-[#070b14] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        <BrowserChrome label="Concept Preview — Studio" />
        <div className="bg-gradient-to-br from-[#0e1526] via-[#070c18] to-[#030713] p-5 sm:p-7">
          <div className="flex items-end justify-between border-b border-white/10 pb-4">
            <span className="font-display text-lg font-medium tracking-[0.14em] text-white">
              VERVE
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-yellow">
              Spatial Design
            </span>
          </div>

          <div className="mt-5 grid grid-cols-12 gap-3">
            <div className="col-span-7 flex min-h-[142px] flex-col justify-between rounded-xl border border-white/12 bg-gradient-to-br from-[#17233a] to-[#091122] p-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-yellow">
                Featured Space
              </span>
              <div>
                <p className="font-display text-xl font-medium text-white">
                  Light, Mass &amp; Silence.
                </p>
                <div className="mt-2 h-[1px] w-16 bg-brand-yellow/70" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="h-full min-h-[42px] rounded-lg border border-dashed border-white/18" />
              </div>
              <div className="rounded-xl border border-brand-yellow/30 bg-brand-yellow/8 px-3 py-2.5 text-[10px] font-medium text-brand-yellow">
                Explore Index →
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} concept D2C storefront preview`}
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#040e1f] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
    >
      <BrowserChrome label="Concept Preview — D2C Brand" />
      <div className="bg-gradient-to-br from-[#071a33] via-[#061124] to-[#030713] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-semibold tracking-[0.08em] text-white uppercase">
            Northstar
          </span>
          <span className="rounded-full border border-white/14 px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-brand-muted">
            Roast Index
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { name: "Midnight Blend", note: "Dark Cocoa · Citrus", tone: "from-brand-blue/35 to-brand-cyan/10" },
            { name: "Solstice Roast", note: "Caramel · Crisp Finish", tone: "from-brand-yellow/25 to-brand-surface" },
            { name: "Reserve Origin", note: "Floral · Balanced", tone: "from-brand-cyan/25 to-brand-blue/15" },
          ].map((product) => (
            <div
              key={product.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className={`h-16 rounded-lg bg-gradient-to-br ${product.tone} border border-white/10`} />
              <p className="mt-3 font-display text-xs font-semibold text-white">
                {product.name}
              </p>
              <p className="mt-0.5 text-[10px] text-brand-muted">{product.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

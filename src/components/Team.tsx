import { team } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

function Icon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "chat":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...common}>
          <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3H8l-4 3v-5.6A8.3 8.3 0 0 1 3.5 11.5 8.4 8.4 0 0 1 12 3.2h.5A8.4 8.4 0 0 1 21 11.5Z" />
          <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...common}>
          <circle cx="9" cy="7.5" r="3.5" />
          <path d="M2.5 19v-1.5a4 4 0 0 1 4-4H11a4 4 0 0 1 4 4V19" />
          <path d="M17 11a3.5 3.5 0 0 0 0-7M21.5 19v-1.5a4 4 0 0 0-3-3.87" />
        </svg>
      );
    case "wrench":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...common}>
          <path d="M12 3l7.5 3v5.2c0 4.6-3.2 7.9-7.5 9.8-4.3-1.9-7.5-5.2-7.5-9.8V6L12 3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

export function Team() {
  return (
    <section className="bg-parchment py-20 sm:py-24">
      <div className="container-apple">
        <Reveal>
          <p className="text-center text-[12px] font-medium uppercase tracking-[0.08em] text-accent">
            {team.eyebrow}
          </p>
          <h2 className="section-title mx-auto mt-4 max-w-[820px] text-center text-balance text-ink">
            {team.title}
          </h2>
          <p className="section-lead mx-auto mt-5 max-w-[620px] text-center text-ink-muted">
            {team.lead}
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.items.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <div className="group h-full rounded-[24px] border border-black/[0.05] bg-white/70 p-6 transition-colors duration-300 hover:bg-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-ink-muted">
                  {item.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

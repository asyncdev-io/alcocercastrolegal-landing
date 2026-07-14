import { SectionHeading } from "@/components/SectionHeading";
import { Tag } from "@/components/Tag";
import { practiceAreas, type PracticeArea } from "@/lib/content";

const icons: Record<PracticeArea["icon"], React.ReactNode> = {
  family: (
    <path d="M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m-2-8h1.5a4.5 4.5 0 0 1 4.5 4.5V20" />
  ),
  contract: (
    <path d="M7 3h8l4 4v14H7V3Zm8 0v4h4M10 12h6m-6 4h6m-6-8h2" />
  ),
  shield: (
    <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-3 10 2 2 4-4" />
  ),
  building: (
    <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6m-6-9h.01M15 12h.01M9 9h.01M15 9h.01" />
  ),
  landmark: (
    <path d="M3 9 12 3l9 6M4 9h16M6 9v9m4-9v9m4-9v9m4-9v9M3 21h18" />
  ),
  calculator: (
    <path d="M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm2 4h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01" />
  ),
};

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Servicios"
        title="Áreas de práctica"
        description="Seis áreas para resolver tu situación legal y fiscal de forma integral."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {practiceAreas.map((area) => (
          <article
            key={area.name}
            className="group rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-gold/50"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-raised text-gold">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[area.icon]}
              </svg>
            </div>
            <h3 className="font-display text-lg font-bold">{area.name}</h3>
            <p className="mt-2 text-sm text-muted">{area.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {area.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

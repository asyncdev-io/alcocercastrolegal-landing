import { SectionHeading } from "@/components/SectionHeading";
import { partners } from "@/lib/content";

export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Nosotros"
        title="Dos especialistas, una solución integral"
        description="El despacho lo formamos una abogada y un economista, con colaboradores de más de 30 años de experiencia respaldando cada caso. Resolvemos lo legal y lo contable sin que tengas que contratar dos despachos."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {partners.map((partner) => (
          <article
            key={partner.name}
            className="rounded-2xl border border-line bg-surface p-8"
          >
            {/* TODO: pending from client — replace initials avatar with professional photo */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-surface-raised font-display text-2xl font-black text-gold">
              {partner.initials}
            </div>
            <h3 className="font-display text-xl font-bold">{partner.name}</h3>
            <p className="mt-1 font-semibold text-gold">{partner.role}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {partner.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <span className="font-semibold text-gold">Áreas: </span>
              <span className="text-muted">{partner.areas}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

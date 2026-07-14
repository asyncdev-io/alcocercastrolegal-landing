import { SectionHeading } from "@/components/SectionHeading";
import { formatMxn, services } from "@/lib/content";

export function Pricing() {
  return (
    <section id="precios" className="border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Precios"
          title="Servicios individuales"
          description="Precios transparentes desde el inicio, en pesos mexicanos. Sin sorpresas."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-background p-6"
            >
              <div>
                <h3 className="font-display font-bold">{service.name}</h3>
                <p className="mt-2 text-sm text-muted">{service.includes}</p>
              </div>
              <p className="shrink-0 text-right">
                <span className="block text-xs uppercase tracking-wide text-muted">
                  Desde
                </span>
                <span className="font-display text-2xl font-black text-gold">
                  {formatMxn(service.priceFrom)}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

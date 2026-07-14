import { SectionHeading } from "@/components/SectionHeading";
import { formatMxn, plans, starPackage } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";

export function Packages() {
  return (
    <section id="paquetes" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Paquetes"
        title="Acompañamiento mensual"
        description="Tu área legal y contable completa por una cuota fija al mes. Cancela cuando lo necesites."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-8 ${
              plan.featured
                ? "border-gold bg-surface-raised shadow-lg shadow-gold/10"
                : "border-line bg-surface"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wide text-background">
                El más popular
              </span>
            )}
            <h3 className="font-display text-xl font-bold">{plan.name}</h3>
            <p className="mt-4">
              <span className="font-display text-4xl font-black text-gold">
                {formatMxn(plan.pricePerMonth)}
              </span>
              <span className="text-muted"> / mes</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {plan.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-gold">
                    ✓
                  </span>
                  <span className="text-muted">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl(
                `Hola, me interesa el paquete mensual "${plan.name}".`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 rounded-full px-6 py-3 text-center font-semibold transition-colors ${
                plan.featured
                  ? "bg-gold text-background hover:bg-gold-light"
                  : "border border-line hover:border-gold hover:text-gold"
              }`}
            >
              Me interesa
            </a>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gold/30 bg-surface p-6 text-center text-sm text-muted">
        <span className="font-display font-bold text-gold">
          ★ {starPackage.name} ({starPackage.priceRange}):
        </span>{" "}
        {starPackage.description}
      </p>
    </section>
  );
}

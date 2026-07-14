"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { formatMxn, plans, services } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";

const complexities = [
  { id: "simple", label: "Sencillo", multiplier: 1 },
  { id: "medium", label: "Intermedio", multiplier: 1.5 },
  { id: "complex", label: "Complejo", multiplier: 2.2 },
] as const;

const modalities = [
  { id: "once", label: "Servicio único" },
  { id: "monthly", label: "Acompañamiento mensual" },
] as const;

type ComplexityId = (typeof complexities)[number]["id"];
type ModalityId = (typeof modalities)[number]["id"];

const roundToFifty = (value: number) => Math.round(value / 50) * 50;

export function QuoteCalculator() {
  const [serviceId, setServiceId] = useState(services[0].id);
  const [complexityId, setComplexityId] = useState<ComplexityId>("simple");
  const [modalityId, setModalityId] = useState<ModalityId>("once");

  const service = services.find((s) => s.id === serviceId) ?? services[0];
  const complexity =
    complexities.find((c) => c.id === complexityId) ?? complexities[0];

  const low = roundToFifty(service.priceFrom * complexity.multiplier);
  const high = roundToFifty(low * 1.3);

  const suggestedPlan =
    modalityId === "monthly"
      ? (plans.find((plan) => plan.pricePerMonth >= low) ?? plans[plans.length - 1])
      : null;

  const message = suggestedPlan
    ? `Hola, usé el cotizador. Me interesa acompañamiento mensual para "${service.name}" (caso ${complexity.label.toLowerCase()}). ¿El paquete ${suggestedPlan.name} me convendría?`
    : `Hola, usé el cotizador. Me interesa "${service.name}" (caso ${complexity.label.toLowerCase()}), estimado ${formatMxn(low)}–${formatMxn(high)}. ¿Me pueden dar un presupuesto?`;

  const selectClasses =
    "w-full rounded-xl border border-line bg-surface-raised px-4 py-3 text-foreground focus:border-gold focus:outline-none";

  return (
    <section id="cotizador" className="border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Cotizador"
          title="Calcula tu presupuesto estimado"
          description="Selecciona el servicio, la complejidad de tu caso y la modalidad. En segundos tienes un rango estimado."
        />
        <div className="grid gap-8 rounded-2xl border border-line bg-background p-8 md:grid-cols-2">
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Servicio</span>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className={selectClasses}
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <fieldset>
              <legend className="mb-2 block text-sm font-semibold">
                Complejidad del caso
              </legend>
              <div className="flex gap-2">
                {complexities.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setComplexityId(c.id)}
                    aria-pressed={complexityId === c.id}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                      complexityId === c.id
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-line text-muted hover:border-gold/50"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 block text-sm font-semibold">
                Modalidad
              </legend>
              <div className="flex gap-2">
                {modalities.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModalityId(m.id)}
                    aria-pressed={modalityId === m.id}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                      modalityId === m.id
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-line text-muted hover:border-gold/50"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-gold/30 bg-surface-raised p-6 text-center">
            {suggestedPlan ? (
              <div>
                <p className="text-sm uppercase tracking-wide text-muted">
                  Paquete sugerido
                </p>
                <p className="mt-2 font-display text-3xl font-black text-gold">
                  {suggestedPlan.name}
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  {formatMxn(suggestedPlan.pricePerMonth)}{" "}
                  <span className="text-sm font-normal text-muted">/ mes</span>
                </p>
                <p className="mt-3 text-sm text-muted">
                  Incluye {suggestedPlan.includes[0].toLowerCase()} y más.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-sm uppercase tracking-wide text-muted">
                  Estimado para {service.name}
                </p>
                <p className="mt-2 font-display text-3xl font-black text-gold">
                  {formatMxn(low)} – {formatMxn(high)}
                </p>
              </div>
            )}
            <div>
              <p className="mt-4 text-xs text-muted">
                Estimado orientativo, sujeto a diagnóstico. Te confirmamos el
                presupuesto exacto antes de iniciar.
              </p>
              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-full bg-gold px-6 py-3 font-semibold text-background transition-colors hover:bg-gold-light"
              >
                Solicitar presupuesto exacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

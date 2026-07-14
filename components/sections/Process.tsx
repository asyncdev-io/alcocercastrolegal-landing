import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section id="como-trabajamos" className="border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un proceso claro en 4 pasos"
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-background p-7"
            >
              <p className="font-display text-4xl font-black text-gold/40">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-lg font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

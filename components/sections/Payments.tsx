import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site-config";

const methods = [
  {
    name: "Transferencia bancaria",
    description: "Te compartimos los datos de la cuenta al confirmar tu servicio.",
  },
  {
    name: "Tarjeta de crédito o débito",
    description: "Paga con tarjeta a través de nuestro enlace de pago seguro.",
  },
  {
    name: "Pago en línea",
    description: "Enlace de pago para liquidar tu servicio desde cualquier lugar.",
  },
];

export function Payments() {
  return (
    <section id="pagos" className="border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Pagos"
          title="Formas de pago"
          description="Emitimos factura (CFDI) por todos nuestros servicios."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {methods.map((method) => (
            <div
              key={method.name}
              className="rounded-2xl border border-line bg-background p-6 text-center"
            >
              <h3 className="font-display font-bold">{method.name}</h3>
              <p className="mt-2 text-sm text-muted">{method.description}</p>
            </div>
          ))}
        </div>
        {siteConfig.paymentLink && (
          <div className="mt-8 text-center">
            <a
              href={siteConfig.paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-8 py-3 font-semibold text-background transition-colors hover:bg-gold-light"
            >
              Pagar en línea
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

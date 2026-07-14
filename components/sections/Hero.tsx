import { siteConfig } from "@/lib/site-config";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.15),transparent_60%)]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pb-20 pt-32 text-center">
        <p className="mb-6 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
          Despacho legal y contable · Atención 100% en línea en todo México
        </p>
        <h1 className="font-display text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Derecho, fiscalidad y contabilidad{" "}
          <span className="text-gold">bajo un mismo techo</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          Atención personalizada, sin burocracia, con respuesta en menos de 24
          horas. Servicios legales y contables juntos, a precio accesible.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-8 py-4 font-semibold text-background transition-colors hover:bg-gold-light"
          >
            Agendar consulta
          </a>
          <a
            href={whatsappUrl(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-8 py-4 font-semibold transition-colors hover:border-gold hover:text-gold"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

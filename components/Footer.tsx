import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-black tracking-tight">
            ALCOCER<span className="text-gold">CASTRO</span>
          </p>
          <p className="mt-1 text-sm text-muted">{siteConfig.tagline}</p>
        </div>
        <div className="text-sm text-muted">
          <p>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
              {siteConfig.email}
            </a>
          </p>
          <p className="mt-1">
            Atención 100% en línea · Cobertura en todo México
          </p>
        </div>
      </div>
      <div className="border-t border-line px-6 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {siteConfig.firmName}. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}

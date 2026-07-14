import { practiceAreas } from "@/lib/content";

export function SpecialtyMarquee() {
  const items = practiceAreas.map((area) => area.name);

  return (
    <section
      aria-label="Áreas de práctica"
      className="overflow-hidden border-y border-line bg-surface py-5"
    >
      <div className="flex w-max animate-marquee gap-12">
        {/* Track duplicated so the -50% keyframe loops seamlessly */}
        {[...items, ...items].map((name, index) => (
          <span
            key={`${name}-${index}`}
            aria-hidden={index >= items.length}
            className="flex items-center gap-12 whitespace-nowrap font-display text-lg font-bold uppercase tracking-widest text-muted"
          >
            {name}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

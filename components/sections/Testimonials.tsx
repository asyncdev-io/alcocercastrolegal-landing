import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="testimonios" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Testimonios"
        title="Lo que dicen nuestros clientes"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.quote}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-7"
          >
            <blockquote className="text-sm leading-relaxed">
              <span aria-hidden className="font-display text-3xl text-gold">
                “
              </span>
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-semibold">{testimonial.author}</p>
              <p className="text-xs text-muted">{testimonial.context}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

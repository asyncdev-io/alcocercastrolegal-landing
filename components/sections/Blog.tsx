import { SectionHeading } from "@/components/SectionHeading";
import { Tag } from "@/components/Tag";
import { blogTeasers } from "@/lib/content";

export function Blog() {
  return (
    <section id="recursos" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Recursos"
        title="Guías y artículos"
        description="Respuestas claras a las dudas legales y fiscales más comunes. Muy pronto."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogTeasers.map((post) => (
          <article
            key={post.title}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-7"
          >
            <div>
              <Tag>{post.category}</Tag>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug">
                {post.title}
              </h3>
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-gold">
              Próximamente
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

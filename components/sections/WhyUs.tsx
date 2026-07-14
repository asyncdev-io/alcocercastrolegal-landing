import { SectionHeading } from "@/components/SectionHeading";
import { comparison } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="por-que-elegirnos" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading
        eyebrow="Por qué elegirnos"
        title="No somos un despacho tradicional"
        description="Y eso es exactamente lo que nos hace diferentes."
      />
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-surface-raised font-display">
            <tr>
              <th className="px-6 py-4 font-bold">Aspecto</th>
              <th className="px-6 py-4 font-bold text-muted">
                Despacho tradicional
              </th>
              <th className="px-6 py-4 font-bold text-gold">Alcocer Castro</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.aspect} className="border-t border-line bg-surface">
                <td className="px-6 py-4 font-medium">{row.aspect}</td>
                <td className="px-6 py-4 text-muted">{row.traditional}</td>
                <td className="px-6 py-4 font-semibold text-gold">{row.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

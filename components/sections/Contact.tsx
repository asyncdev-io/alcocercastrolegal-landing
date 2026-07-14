"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { whatsappUrl } from "@/lib/whatsapp";

type FormState = {
  name: string;
  contact: string;
  serviceId: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  contact: "",
  serviceId: services[0].id,
  message: "",
};

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) {
    errors.name = "Escribe tu nombre.";
  }
  const contact = form.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = /^[\d\s()+-]{10,}$/.test(contact);
  if (!isEmail && !isPhone) {
    errors.contact = "Escribe un correo o teléfono válido.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "Cuéntanos brevemente tu caso (mínimo 10 caracteres).";
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});

  const update = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const service = services.find((s) => s.id === form.serviceId);
    const text = [
      `Hola, soy ${form.name.trim()}.`,
      `Servicio de interés: ${service?.name ?? "por definir"}.`,
      `Mi caso: ${form.message.trim()}`,
      `Contacto: ${form.contact.trim()}`,
    ].join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  const inputClasses = (hasError: boolean) =>
    `w-full rounded-xl border bg-surface-raised px-4 py-3 text-foreground placeholder:text-muted/60 focus:outline-none ${
      hasError ? "border-red-400" : "border-line focus:border-gold"
    }`;

  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Contacto"
        title="Cuéntanos tu caso"
        description="La orientación inicial no tiene costo ni compromiso. Respondemos en menos de 24 horas."
      />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-line bg-surface p-8"
        >
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Nombre</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name")(e.target.value)}
              placeholder="Tu nombre"
              className={inputClasses(Boolean(errors.name))}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name}</p>
            )}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">
              Correo o teléfono
            </span>
            <input
              type="text"
              value={form.contact}
              onChange={(e) => update("contact")(e.target.value)}
              placeholder="tucorreo@ejemplo.com o 55 1234 5678"
              className={inputClasses(Boolean(errors.contact))}
            />
            {errors.contact && (
              <p className="mt-1 text-xs text-red-400">{errors.contact}</p>
            )}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">
              Servicio de interés
            </span>
            <select
              value={form.serviceId}
              onChange={(e) => update("serviceId")(e.target.value)}
              className={inputClasses(false)}
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Tu caso</span>
            <textarea
              value={form.message}
              onChange={(e) => update("message")(e.target.value)}
              placeholder="Cuéntanos brevemente qué necesitas…"
              rows={4}
              className={inputClasses(Boolean(errors.message))}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-400">{errors.message}</p>
            )}
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-gold px-6 py-4 font-semibold text-background transition-colors hover:bg-gold-light"
          >
            Enviar por WhatsApp
          </button>
          <p className="text-center text-xs text-muted">
            Al enviar se abrirá WhatsApp con tu mensaje listo para mandarlo.
          </p>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h3 className="font-display font-bold">Agenda una llamada</h3>
            <p className="mt-2 text-sm text-muted">
              Elige el día y la hora que mejor te acomode.
            </p>
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full border border-gold px-6 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-background"
            >
              Ver agenda en línea
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h3 className="font-display font-bold">Escríbenos directo</h3>
            <p className="mt-2 text-sm text-muted">
              WhatsApp es la vía más rápida: respuesta garantizada en menos de
              24 horas.
            </p>
            <a
              href={whatsappUrl("Hola, quiero orientación sobre mi caso.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full border border-gold px-6 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-background"
            >
              Abrir WhatsApp
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h3 className="font-display font-bold">Correo</h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block text-sm text-muted transition-colors hover:text-gold"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

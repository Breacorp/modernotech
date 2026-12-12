"use client";

import React, { useEffect, useState } from "react";
import { Reveal } from "@moderno/motion";
import { ModernoButton } from "./ModernoButton";

/**
 * Formulario de contacto comercial.
 *
 * No hay backend de correo conectado al hub, por lo que el envío compone un
 * correo real hacia contacto@moderno.com.ar (dirección pública ya usada en
 * /ayuda y /pricing). Nunca se simula un envío exitoso: el estado de éxito
 * indica que se abrió el cliente de correo del usuario.
 */
const CONTACT_EMAIL = "contacto@moderno.com.ar";

const PROJECT_TYPES = [
  { value: "desarrollo", label: "Desarrollo de software a medida" },
  { value: "ia", label: "Inteligencia artificial y agentes" },
  { value: "automatizacion", label: "Automatización e integraciones" },
  { value: "infraestructura", label: "Infraestructura y soluciones tecnológicas" },
  { value: "productos", label: "Productos Moderno Tech" },
  { value: "modelo", label: "Revender / marca propia (white label)" },
  { value: "otro", label: "Otro" },
] as const;

type ProjectTypeValue = (typeof PROJECT_TYPES)[number]["value"];

interface FormState {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  projectType: ProjectTypeValue | "";
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  projectType: "",
  message: "",
};

const inputClasses =
  "moderno-focus h-12 w-full rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 text-sm font-light text-[var(--moderno-text)] placeholder:text-[var(--moderno-text-subtle)] transition-colors hover:border-white/[0.18] focus:border-[var(--moderno-accent)]/60";

const labelClasses =
  "mb-2 block text-[13px] font-medium text-[var(--moderno-text-muted)]";

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Preselección comercial: ?tipo=desarrollo|ia|automatizacion|...
  // Sincroniza estado inicial desde la URL una sola vez al montar (mismo
  // patrón que ProductCatalog con ?area= / ?q=).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tipo = params.get("tipo");
    if (tipo && PROJECT_TYPES.some((option) => option.value === tipo)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única de parámetro externo al montar
      setForm((current) => ({
        ...current,
        projectType: tipo as ProjectTypeValue,
      }));
    }
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Contanos tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Ingresá un email válido para poder responderte.";
    }
    if (!form.projectType) {
      nextErrors.projectType = "Elegí el tipo de proyecto.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Contanos un poco más (mínimo 10 caracteres).";
    }

    if (form.whatsapp.trim() && !/^[+\d][\d\s()-]{6,}$/.test(form.whatsapp.trim())) {
      nextErrors.whatsapp = "Revisá el formato del número de WhatsApp.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const projectLabel =
      PROJECT_TYPES.find((option) => option.value === form.projectType)?.label ??
      "Consulta";
    const subject = `Consulta web — ${projectLabel} — ${form.name.trim()}`;
    const body = [
      `Nombre: ${form.name.trim()}`,
      form.company.trim() ? `Empresa: ${form.company.trim()}` : null,
      `Email: ${form.email.trim()}`,
      form.whatsapp.trim() ? `WhatsApp: ${form.whatsapp.trim()}` : null,
      `Tipo de proyecto: ${projectLabel}`,
      "",
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const fieldError = (field: keyof FormState) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-2 text-[13px] font-light text-red-300/90" role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <Reveal>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Contacto
            </p>
            <h2
              id="contact-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Construyamos algo moderno.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Contanos qué necesitás desarrollar, automatizar o integrar. El
              formulario abre tu cliente de correo con el mensaje ya armado
              hacia{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="moderno-focus rounded font-medium text-[var(--moderno-text)] underline-offset-4 transition-colors hover:text-[var(--moderno-accent-light)] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            <ul className="mt-8 space-y-3 text-sm font-light text-[var(--moderno-text-muted)]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>Desarrollo de software, IA, automatización e infraestructura.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>Productos del ecosistema y modelo revendedor / white label.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>Si preferís, dejá tu WhatsApp en el mensaje y te contactamos ahí.</span>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
            aria-describedby={submitted ? "contact-success" : undefined}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClasses}>
                  Nombre *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={inputClasses}
                />
                {fieldError("name")}
              </div>

              <div>
                <label htmlFor="contact-company" className={labelClasses}>
                  Empresa
                </label>
                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Nombre de tu empresa (opcional)"
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClasses}>
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="nombre@empresa.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={inputClasses}
                />
                {fieldError("email")}
              </div>

              <div>
                <label htmlFor="contact-whatsapp" className={labelClasses}>
                  WhatsApp
                </label>
                <input
                  id="contact-whatsapp"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+54 9 11 1234 5678 (opcional)"
                  value={form.whatsapp}
                  onChange={(e) => updateField("whatsapp", e.target.value)}
                  aria-invalid={!!errors.whatsapp}
                  aria-describedby={errors.whatsapp ? "contact-whatsapp-error" : undefined}
                  className={inputClasses}
                />
                {fieldError("whatsapp")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-type" className={labelClasses}>
                  Tipo de proyecto *
                </label>
                <select
                  id="contact-type"
                  value={form.projectType}
                  onChange={(e) =>
                    updateField("projectType", e.target.value)
                  }
                  aria-invalid={!!errors.projectType}
                  aria-describedby={errors.projectType ? "contact-projectType-error" : undefined}
                  className={`${inputClasses} appearance-none [&>option]:bg-[#111821]`}
                >
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  {PROJECT_TYPES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {fieldError("projectType")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className={labelClasses}>
                  ¿Qué necesitás resolver? *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Contanos el contexto: qué hacés hoy, qué querés lograr y en qué etapa estás."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${inputClasses} h-auto resize-y py-3.5 leading-relaxed`}
                />
                {fieldError("message")}
              </div>
            </div>

            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <ModernoButton type="submit" size="lg">
                Enviar consulta
              </ModernoButton>
              <p className="text-[13px] font-light text-[var(--moderno-text-subtle)]">
                Se abre tu correo con el mensaje listo para enviar.
              </p>
            </div>

            {submitted && (
              <p
                id="contact-success"
                role="status"
                className="mt-6 rounded-xl border border-[var(--moderno-accent)]/30 bg-[var(--moderno-accent)]/[0.07] px-4 py-3 text-sm font-light text-[var(--moderno-text)]"
              >
                Abrimos tu cliente de correo con la consulta armada. Si no se
                abrió, escribinos directamente a{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="moderno-focus rounded font-medium underline-offset-4 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
};

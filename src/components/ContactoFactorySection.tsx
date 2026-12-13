"use client";

import React, { useEffect, useState } from "react";
import { Reveal } from "@moderno/motion";
import { ModernoButton } from "./ModernoButton";

const CONTACT_EMAIL = "contacto@moderno.com.ar";
const PROJECT_TYPES_FACTORY = [
  { value: "desarrollo", label: "Desarrollo de software a medida" },
  { value: "ia", label: "Inteligencia artificial y agentes" },
  { value: "automatizacion", label: "Automatización e integraciones" },
  { value: "infraestructura", label: "Infraestructura y soluciones tecnológicas" },
  { value: "productos", label: "Productos Moderno Tech" },
  { value: "consultoria", label: "Consultoría y asesoramiento tecnológico" },
  { value: "otro", label: "Otro" },
] as const;

type ProjectTypeValue = (typeof PROJECT_TYPES_FACTORY)[number]["value"];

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
  "modern-focus h-12 w-full rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 text-sm font-light text-[var(--moderno-text)] placeholder:text-[var(--moderno-text-subtle)] transition-colors hover:border-white/[0.18] focus:border-[var(--moderno-accent)]/60";

const labelClasses = "mb-2 block text-[13px] font-medium text-[var(--moderno-text-muted)]";

export const ContactoFactorySection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Preselección desde URL: ?tipo=desarrollo|ia|...
  // Sincroniza estado inicial desde la URL una sola vez al montar
  const params = new URLSearchParams(window.location.search);
  const tipo = params.get("tipo");
  if (tipo && PROJECT_TYPES_FACTORY.some((option) => option.value === tipo)) {
    // Aplicar preselección al montar
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirigir al cliente de correo con mensaje pre-armado
    const subject = `Consulta web - ${form.projectType} - ${form.name.trim()}`;
    const body = `
Nombre: ${form.name.trim()}

Empresa: ${form.company.trim()}

Email: ${form.email.trim()}

WhatsApp: ${form.whatsapp.trim()}

Message: ${form.message.trim()}`;
    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Contanos tu nombre.";
    if (
      !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email.trim())
    )
      nextErrors.email = "Ingresá un email válido para poder responderte.";
    if (!form.projectType) nextErrors.projectType = "Elegí el tipo de proyecto.";
    if (form.message.trim().length < 10)
      nextErrors.message = "El mensaje debe tener al menos 10 caracteres.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal delay={0.08}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Contacto comercial
            </p>
            <h2
              id="contacto-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Construyamos algo moderno
            </h2>
            <p className="mt-5 max-w-md text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Contanos qué necesitás desarrollar, automatizar o integrar. El
              formulario abre tu cliente de correo con el mensaje ya armado
              hacia
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="modern-focus rounded font-medium text-[var(--moderno-text)] underline-offset-4 transition-colors hover:text-[var(--moderno-accent-light)] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>.
            </p>

            <ul className="mt-8 space-y-3 text-sm font-light text-[var(--moderno-text-muted)]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Desarrollo de software a medida</strong>: Aplicaciones empresariales a medida, sistemas internos y soluciones personalizadas.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Inteligencia artificial y agentes</strong>: Agentes conversacionales, automatización de procesos decisionales y IA generativa para tu negocio.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Automatización e integraciones</strong>: Conexión de sistemas heterogéneos, flujos operativos y APIs de alta performance.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Infraestructura y soluciones tecnológicas</strong>: Servidores dedicados, redes privadas, backup continuo y almacenamiento cloud.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Productos Moderno Tech</strong>: Catálogo de productos estándar y soluciones embebidas para distintos rubros.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Consultoría y asesoramiento tecnológico</strong>: Diagnóstico arquitectónico, definición de roadmap y acompañamiento técnico especializado.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                <span>
                  <strong>Otro</strong>: Descripción de tu necesidad particular fuera de las categorías anteriores.
                </span>
              </li>
            </ul>
          </div>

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
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={inputClasses}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-2 text-[13px] font-light text-red-300/90"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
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
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={inputClasses}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-2 text-[13px] font-light text-red-300/90"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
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
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  aria-invalid={!!errors.whatsapp}
                  aria-describedby={errors.whatsapp ? "contact-whatsapp-error" : undefined}
                  className={inputClasses}
                />
                {errors.whatsapp && (
                  <p
                    id="contact-whatsapp-error"
                    className="mt-2 text-[13px] font-light text-red-300/90"
                    role="alert"
                  >
                    {errors.whatsapp}
                  </p>
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-type" className={labelClasses}>
                Tipo de proyecto *
              </label>
              <select
                id="contact-type"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value as ProjectTypeValue })}
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? "contact-projectType-error" : undefined}
                className={`${inputClasses} appearance-none [&>option]:bg-[#111821]`}
              >
                <option value="" disabled>
                  Elegí una opción
                </option>
                {PROJECT_TYPES_FACTORY.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.projectType && (
                <p
                  id="contact-projectType-error"
                  className="mt-2 text-[13px] font-light text-red-300/90"
                  role="alert"
                >
                  {errors.projectType}
                </p>
              )}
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
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${inputClasses} h-auto resize-y py-3.5 leading-relaxed`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-2 text-[13px] font-light text-red-300/90"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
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
                abrió, escribínos directamente a
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="modern-focus rounded font-medium underline-offset-4 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>.
              </p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
};

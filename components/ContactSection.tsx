"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTACT } from "@/lib/site-data";
import { CheckIcon } from "./Icons";

interface ContactSectionProps {
  variant?: "home" | "page";
}

export default function ContactSection({ variant = "home" }: ContactSectionProps) {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const isPage = variant === "page";
  const formCopy = isPage ? t.contactPage : t.home.contact;

  const [state, handleSubmit, resetForm] = useForm("xeakpyoa", {
    data: {
      source: isPage ? "Contact Page" : "Home Page",
      locale,
    },
  });
  const submitted = state.succeeded;

  return (
    <section
      id="contact"
      className={`relative w-full overflow-hidden bg-[#0d0a08] text-[#F2EFE9] flex items-center ${
        isPage
          ? "min-h-[100svh] pt-28 pb-16 md:pt-36 md:pb-24"
          : "py-16 md:py-28"
      }`}
    >
      {/* Background Image */}
      <Image
        src="/images/contact.jpg"
        alt="Al-Saqr Contracting Engineering Team"
        fill
        sizes="100vw"
        quality={95}
        preload={isPage}
        fetchPriority={isPage ? "high" : undefined}
        loading={isPage ? undefined : "lazy"}
        decoding="async"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d0a08]/80 via-[#0d0a08]/65 to-[#0d0a08]/75" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Massive Heading & Direct Contact Details */}
          <div className="lg:col-span-6 flex flex-col">
            <h1 className="font-owners font-extrabold uppercase tracking-tight text-[#F2EFE9] leading-[0.9] text-4xl sm:text-6xl lg:text-[5.75rem] xl:text-[6.75rem]">
              {locale === "en" ? (
                <>
                  <span className="block">GET IN</span>
                  <span className="block">TOUCH</span>
                </>
              ) : (
                formCopy.heading
              )}
            </h1>

            <p className="mt-5 mb-8 md:mt-8 md:mb-12 text-sm sm:text-base md:text-lg text-[#E3DED6]/80 font-normal">
              {formCopy.subtitle}
            </p>

            {/* Address */}
            <div className="mb-8 md:mb-10">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#747F89] mb-2.5">
                {t.contactInfo.addressLabel}
              </h2>
              <p className="text-sm md:text-[15px] text-[#F2EFE9] leading-relaxed">
                {t.contactInfo.address}
              </p>
            </div>

            {/* Phones & Email side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#747F89] mb-2.5">
                  {t.contactInfo.phonesLabel}
                </h2>
                <div className="flex flex-col gap-1.5" dir="ltr">
                  {SITE_CONTACT.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-sm md:text-[15px] text-[#F2EFE9] hover:text-[#B8D5E0] transition-colors w-fit"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#747F89] mb-2.5">
                  {t.contactInfo.emailLabel}
                </h2>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="text-sm md:text-[15px] text-[#F2EFE9] hover:text-[#B8D5E0] transition-colors break-all"
                >
                  {SITE_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Frosted Transparent Underline Form */}
          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-[460px] border border-white/15 bg-[#0d0a08]/45 backdrop-blur-md p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center gap-5">
                  <div className="h-14 w-14 bg-[#1A4EA2] flex items-center justify-center text-white">
                    <CheckIcon className="w-6 h-6" />
                  </div>
                  <h3 className="font-owners text-2xl md:text-3xl font-bold text-[#F2EFE9]">
                    {t.home.contact.submittedTitle}
                  </h3>
                  <p className="text-sm md:text-base text-[#E3DED6]/80 max-w-md">
                    {t.home.contact.submittedMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-2 bg-[#F2EFE9] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0d0a08] hover:bg-[#1A4EA2] hover:text-white transition-colors cursor-pointer"
                  >
                    {t.home.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div>
                    <label
                      htmlFor={`name-${variant}`}
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2EFE9] mb-1.5"
                    >
                      {formCopy.nameLabel}
                    </label>
                    <input
                      id={`name-${variant}`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={state.submitting}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={formCopy.namePlaceholder}
                      className="w-full border-0 border-b border-white/25 bg-transparent px-0 py-2.5 text-sm md:text-base text-[#F2EFE9] placeholder:text-white/40 focus:border-[#F2EFE9] focus:outline-none transition-colors disabled:opacity-60"
                    />
                    <ValidationError
                      prefix={formCopy.nameLabel.replace("*", "")}
                      field="name"
                      errors={state.errors}
                      className="mt-1.5 text-xs text-red-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`email-${variant}`}
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2EFE9] mb-1.5"
                    >
                      {formCopy.emailLabel}
                    </label>
                    <input
                      id={`email-${variant}`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={state.submitting}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={formCopy.emailPlaceholder}
                      className="w-full border-0 border-b border-white/25 bg-transparent px-0 py-2.5 text-sm md:text-base text-[#F2EFE9] placeholder:text-white/40 focus:border-[#F2EFE9] focus:outline-none transition-colors disabled:opacity-60"
                    />
                    <ValidationError
                      prefix={formCopy.emailLabel.replace("*", "")}
                      field="email"
                      errors={state.errors}
                      className="mt-1.5 text-xs text-red-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`message-${variant}`}
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2EFE9] mb-1.5"
                    >
                      {formCopy.messageLabel}
                    </label>
                    <textarea
                      id={`message-${variant}`}
                      name="message"
                      rows={3}
                      required={isPage}
                      disabled={state.submitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={formCopy.messagePlaceholder}
                      className="w-full border-0 border-b border-white/25 bg-transparent px-0 py-2.5 text-sm md:text-base text-[#F2EFE9] placeholder:text-white/40 focus:border-[#F2EFE9] focus:outline-none transition-colors resize-none disabled:opacity-60"
                    />
                    <ValidationError
                      prefix={formCopy.messageLabel.replace("*", "")}
                      field="message"
                      errors={state.errors}
                      className="mt-1.5 text-xs text-red-400"
                    />
                  </div>

                  <ValidationError
                    errors={state.errors}
                    className="border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                  />

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="inline-flex items-center justify-center bg-[#F2EFE9] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0d0a08] hover:bg-[#1A4EA2] hover:text-white transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {state.submitting ? formCopy.submitting : formCopy.submit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import { LEAD_OPEN_EVENT, LEAD_STEPS, leadMessage } from "@/lib/leads";

// A short project questionnaire that turns a website visit into a qualified
// enquiry. The visitor's answers become a ready-to-send WhatsApp (or email)
// message, and a copy is posted to /api/lead for the team's lead sheet.

const COPY = {
  en: {
    launcher: "start a project",
    title: "let's find your fit",
    intro: "Five quick questions, about a minute. We reply personally.",
    steps: {
      services: "what do you need help with?",
      profile: "which describes you best?",
      budget: "what budget do you have in mind?",
      timeline: "when do you want to start?",
      details: "where should we reply?",
    },
    pickAny: "pick all that apply",
    name: "your name *",
    business: "business or brand name",
    city: "city",
    phone: "phone / whatsapp",
    email: "email",
    contactHint: "add a phone number or email so we can reply *",
    note: "anything else we should know?",
    next: "next",
    back: "back",
    review: "review",
    summary: "your enquiry",
    send: "send enquiry",
    sending: "sending…",
    done: "thank you. your enquiry has reached our team and we will get back to you personally.",
    failed: "we couldn't send it automatically. please email it to us instead, your answers are already filled in:",
    sendEmail: "email admin@tmm-world.com",
    restart: "start again",
    close: "close",
    privacy: "We only use these details to reply to your enquiry.",
  },
  fr: {
    launcher: "démarrer un projet",
    title: "trouvons la bonne approche",
    intro: "Cinq questions rapides, environ une minute. Nous répondons personnellement.",
    steps: {
      services: "de quoi avez-vous besoin ?",
      profile: "qu'est-ce qui vous décrit le mieux ?",
      budget: "quel budget envisagez-vous ?",
      timeline: "quand souhaitez-vous commencer ?",
      details: "où devons-nous vous répondre ?",
    },
    pickAny: "plusieurs choix possibles",
    name: "votre nom *",
    business: "entreprise ou marque",
    city: "ville",
    phone: "téléphone / whatsapp",
    email: "email",
    contactHint: "ajoutez un téléphone ou un email pour que nous puissions répondre *",
    note: "autre chose à nous dire ?",
    next: "suivant",
    back: "retour",
    review: "vérifier",
    summary: "votre demande",
    send: "envoyer la demande",
    sending: "envoi…",
    done: "merci. votre demande est bien arrivée et nous vous répondrons personnellement.",
    failed: "l'envoi automatique a échoué. envoyez-la-nous par email, vos réponses sont déjà remplies :",
    sendEmail: "écrire à admin@tmm-world.com",
    restart: "recommencer",
    close: "fermer",
    privacy: "Ces informations servent uniquement à répondre à votre demande.",
  },
};

const ADMIN_EMAIL = "admin@tmm-world.com";
const ORDER = ["services", "profile", "budget", "timeline", "details", "summary"];
const EMPTY = { services: [], profile: "", budget: "", timeline: "", name: "", business: "", city: "", phone: "", email: "", note: "", website: "" };

const LABEL = "text-[10px] uppercase tracking-[0.25em] text-[#908e8b] font-semibold";
const INPUT =
  "w-full bg-transparent border-b border-white/15 focus:border-[#d4c3b3] outline-none py-2 text-sm text-[#e6e4e2] placeholder:text-[#908e8b]/70 transition-colors";

export default function LeadAssistant() {
  const { language } = useLanguage();
  const t = COPY[language] || COPY.en;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [lead, setLead] = useState(EMPTY);
  // idle | sending | sent | failed
  const [status, setStatus] = useState("idle");
  const sent = status === "sent" || status === "failed";

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(LEAD_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(LEAD_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = ORDER[step];
  const payload = useMemo(() => ({ ...lead, page: pathname, lang: language }), [lead, pathname, language]);
  const message = useMemo(() => leadMessage(payload), [payload]);

  const canContinue =
    current === "services" ? lead.services.length > 0 :
    current === "details" ? lead.name.trim().length > 1 && (lead.phone.trim().length >= 6 || /\S+@\S+\.\S+/.test(lead.email)) :
    current === "summary" ? true :
    Boolean(lead[current]);

  const set = (key, value) => setLead((l) => ({ ...l, [key]: value }));
  const toggleService = (id) =>
    setLead((l) => ({
      ...l,
      services: l.services.includes(id) ? l.services.filter((s) => s !== id) : [...l.services, id],
    }));
  const choose = (key, id) => {
    set(key, id);
    setTimeout(() => setStep((s) => Math.min(s + 1, ORDER.length - 1)), 180);
  };

  const submit = async () => {
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.delivered ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const emailHref = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(
    `New project enquiry: ${lead.business || lead.name}`
  )}&body=${encodeURIComponent(message)}`;

  const restart = () => {
    setLead(EMPTY);
    setStep(0);
    setStatus("idle");
  };

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="lead-assistant"
        className={`fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[35] flex items-center gap-3 rounded-full border border-white/15 bg-[#0c0c0c]/90 backdrop-blur px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-[#e6e4e2] hover:border-[#d4c3b3] hover:text-[#d4c3b3] transition-all duration-500 ${open ? "opacity-0 pointer-events-none translate-y-2" : "opacity-100"}`}
      >
        <span className="relative flex w-1.5 h-1.5">
          <span className="absolute inset-0 rounded-full bg-[#d4c3b3] animate-ping opacity-60" />
          <span className="relative w-1.5 h-1.5 rounded-full bg-[#d4c3b3]" />
        </span>
        {t.launcher}
      </button>

      {/* Panel */}
      <div
        id="lead-assistant"
        role="dialog"
        aria-modal="false"
        aria-label={t.title}
        data-lenis-prevent
        className={`fixed z-[35] bottom-0 right-0 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 w-full sm:w-[400px] max-h-[85vh] overflow-y-auto bg-[#0c0c0c] border border-white/10 shadow-2xl transition-all duration-500 ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        <div className="flex items-start justify-between gap-6 px-6 pt-6 pb-4 border-b border-white/5">
          <div className="flex flex-col gap-2">
            <span className={LABEL}>tmm-world</span>
            <h2 className="font-serif text-2xl text-[#e6e4e2] font-light lowercase leading-tight">{t.title}</h2>
            {step === 0 && !sent && <p className="text-xs text-[#908e8b] leading-relaxed">{t.intro}</p>}
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-[10px] uppercase tracking-[0.25em] text-[#908e8b] hover:text-white transition-colors pt-1"
          >
            {t.close}
          </button>
        </div>

        {/* Progress */}
        <div className="flex gap-1 px-6 pt-4" aria-hidden="true">
          {ORDER.map((s, i) => (
            <span key={s} className={`h-px flex-1 transition-colors duration-500 ${i <= step ? "bg-[#d4c3b3]" : "bg-white/10"}`} />
          ))}
        </div>

        <div className="px-6 py-6 flex flex-col gap-5">
          {sent ? (
            <div className="flex flex-col gap-5">
              <p className="text-sm text-[#e6e4e2] leading-relaxed">{status === "sent" ? t.done : t.failed}</p>
              {status === "failed" && (
                <a
                  href={emailHref}
                  className="flex items-center justify-between rounded-full bg-[#d4c3b3] text-black px-6 py-3 text-[11px] uppercase tracking-[0.25em] hover:bg-white transition-colors"
                >
                  {t.sendEmail}
                  <span aria-hidden="true">→</span>
                </a>
              )}
              <button type="button" onClick={restart} className="w-fit text-[10px] uppercase tracking-[0.25em] text-[#908e8b] hover:text-white transition-colors">
                {t.restart}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-[#908e8b]">{String(step + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-lg text-[#e6e4e2] lowercase leading-snug">
                  {current === "summary" ? t.summary : t.steps[current]}
                </h3>
              </div>

              {current === "services" && (
                <>
                  <span className={LABEL}>{t.pickAny}</span>
                  <div className="flex flex-wrap gap-2">
                    {LEAD_STEPS.services.options.map((o) => {
                      const on = lead.services.includes(o.id);
                      return (
                        <button
                          key={o.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleService(o.id)}
                          className={`rounded-full border px-4 py-2 text-xs lowercase transition-colors ${on ? "border-[#d4c3b3] bg-[#d4c3b3] text-black" : "border-white/15 text-[#e6e4e2] hover:border-[#d4c3b3]"}`}
                        >
                          {o[language] || o.en}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {["profile", "budget", "timeline"].includes(current) && (
                <ul className="flex flex-col border-t border-white/5">
                  {LEAD_STEPS[current].options.map((o) => {
                    const on = lead[current] === o.id;
                    return (
                      <li key={o.id} className="border-b border-white/5">
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => choose(current, o.id)}
                          className={`w-full flex items-center justify-between py-3 text-sm lowercase text-left transition-colors ${on ? "text-[#d4c3b3]" : "text-[#e6e4e2] hover:text-[#d4c3b3]"}`}
                        >
                          {o[language] || o.en}
                          <span aria-hidden="true" className={on ? "text-[#d4c3b3]" : "text-[#908e8b]"}>{on ? "●" : "→"}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              {current === "details" && (
                <form
                  className="flex flex-col gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (canContinue) setStep((s) => s + 1);
                  }}
                >
                  <input className={INPUT} placeholder={t.name} value={lead.name} onChange={(e) => set("name", e.target.value)} maxLength={80} autoComplete="name" required />
                  <input className={INPUT} placeholder={t.business} value={lead.business} onChange={(e) => set("business", e.target.value)} maxLength={120} autoComplete="organization" />
                  <input className={INPUT} placeholder={t.city} value={lead.city} onChange={(e) => set("city", e.target.value)} maxLength={60} autoComplete="address-level2" />
                  <input className={INPUT} placeholder={t.phone} value={lead.phone} onChange={(e) => set("phone", e.target.value)} maxLength={20} type="tel" autoComplete="tel" />
                  <input className={INPUT} placeholder={t.email} value={lead.email} onChange={(e) => set("email", e.target.value)} maxLength={120} type="email" autoComplete="email" />
                  <textarea className={`${INPUT} resize-none`} rows={2} placeholder={t.note} value={lead.note} onChange={(e) => set("note", e.target.value)} maxLength={600} />
                  {/* Honeypot: hidden from people, filled by bots */}
                  <input tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" value={lead.website} onChange={(e) => set("website", e.target.value)} />
                  <p className="text-[11px] text-[#908e8b]">{t.contactHint}</p>
                  <p className="text-[11px] text-[#908e8b]">{t.privacy}</p>
                  <button type="submit" className="hidden" />
                </form>
              )}

              {current === "summary" && (
                <div className="flex flex-col gap-5">
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#908e8b] border-l border-white/10 pl-4">{message}</pre>
                  <button
                    type="button"
                    onClick={submit}
                    disabled={status === "sending"}
                    className="flex items-center justify-between rounded-full bg-[#d4c3b3] text-black px-6 py-3 text-[11px] uppercase tracking-[0.25em] hover:bg-white disabled:opacity-60 disabled:cursor-wait transition-colors"
                  >
                    {status === "sending" ? t.sending : t.send}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className={`text-[10px] uppercase tracking-[0.25em] text-[#908e8b] hover:text-white transition-colors ${step === 0 ? "invisible" : ""}`}
                >
                  ← {t.back}
                </button>
                {current !== "summary" && (
                  <button
                    type="button"
                    disabled={!canContinue}
                    onClick={() => setStep((s) => s + 1)}
                    className="text-[10px] uppercase tracking-[0.25em] text-[#e6e4e2] hover:text-[#d4c3b3] disabled:text-white/20 disabled:cursor-not-allowed transition-colors"
                  >
                    {current === "details" ? t.review : t.next} →
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// Small button other components can use to open the assistant.
export function OpenLeadAssistant({ children, className = "" }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(LEAD_OPEN_EVENT))} className={className}>
      {children}
    </button>
  );
}

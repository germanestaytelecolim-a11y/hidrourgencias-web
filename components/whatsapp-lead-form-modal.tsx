"use client";

import { useEffect, useState } from "react";

import { WhatsAppLeadForm } from "@/components/whatsapp-lead-form";
import type { LeadType } from "@/lib/conversion";

export const WHATSAPP_LEAD_FORM_EVENT = "hu:open-whatsapp-lead-form";

type FormContext = { type?: LeadType; location?: string };

export function openWhatsAppLeadForm(context: FormContext = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<FormContext>(WHATSAPP_LEAD_FORM_EVENT, { detail: context }));
}

export function WhatsAppLeadFormModal() {
  const [context, setContext] = useState<FormContext | null>(null);

  useEffect(() => {
    function handleOpen(event: Event) {
      setContext((event as CustomEvent<FormContext>).detail || {});
    }

    window.addEventListener(WHATSAPP_LEAD_FORM_EVENT, handleOpen);
    return () => window.removeEventListener(WHATSAPP_LEAD_FORM_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!context) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [context]);

  if (!context) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/72 p-2 backdrop-blur-sm sm:items-center sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Formulario previo para WhatsApp"
    >
      <div className="relative w-full max-w-6xl">
        <WhatsAppLeadForm variant="modal" leadType={context.type} ctaLocation={context.location} onClose={() => setContext(null)} />
      </div>
    </div>
  );
}

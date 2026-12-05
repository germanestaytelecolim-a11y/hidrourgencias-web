"use client";

import { useEffect, useState } from "react";

import { WhatsAppLeadForm } from "@/components/whatsapp-lead-form";
import { captureCampaignParams, type LeadType } from "@/lib/conversion";

const contactOriginStorageKey = "hidrourgencias_contact_origin";
const validLeadTypes = new Set<string>(["emergency", "maintenance", "diagnostic"]);
type ContactDraft = { origin: string; leadType?: LeadType; ctaLocation?: string };

function readOrigin() {
  try {
    return (window.sessionStorage.getItem(contactOriginStorageKey) ?? "").slice(0, 2000);
  } catch {
    return "";
  }
}

export function ContactOriginForm() {
  const [draft, setDraft] = useState<ContactDraft>({ origin: "" });

  useEffect(() => {
    let frame = 0;
    let initialized = false;

    function syncDraft() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const query = new URLSearchParams(window.location.search);
        const hash = new URLSearchParams(window.location.hash.slice(1));
        const suppliedOrigin = query.get("origen") ?? hash.get("origen");
        const type = hash.get("tipo");
        const location = hash.get("cta");
        const leadType = type && validLeadTypes.has(type) ? type as LeadType : undefined;
        const ctaLocation = location && /^[a-z0-9_]{1,48}$/.test(location) ? location : undefined;
        if (initialized && suppliedOrigin === null && !leadType) return;
        initialized = true;
        const origin = (suppliedOrigin ?? (leadType ? "" : readOrigin())).slice(0, 2000);

        captureCampaignParams();
        setDraft({ origin, leadType, ctaLocation });
        if (suppliedOrigin === null && !leadType) return;

        if (origin) {
          try {
            window.sessionStorage.setItem(contactOriginStorageKey, origin);
          } catch {
            // The current form remains usable when storage is unavailable.
          }
        }

        query.delete("origen");
        if (leadType) {
          // Keep the non-personal selection and attribution available on reload.
          const cleanHash = new URLSearchParams({ tipo: leadType });
          if (ctaLocation) cleanHash.set("cta", ctaLocation);
          hash.forEach((value, key) => {
            if (/^utm_(source|medium|campaign)$/.test(key) && value.length <= 200) cleanHash.set(key, value);
          });
          const remaining = query.toString();
          window.history.replaceState(window.history.state, "", "/contacto" + (remaining ? "?" + remaining : "") + "#" + cleanHash.toString());
        } else {
          const remaining = query.toString();
          window.history.replaceState(window.history.state, "", "/contacto" + (remaining ? "?" + remaining : "") + "#whatsapp-solicitud");
        }
        document.getElementById("whatsapp-solicitud")?.scrollIntoView({ block: "start" });
      });
    }

    syncDraft();
    window.addEventListener("hashchange", syncDraft);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncDraft);
    };
  }, []);

  return <WhatsAppLeadForm key={JSON.stringify(draft)} initialDescription={draft.origin} leadType={draft.leadType} ctaLocation={draft.ctaLocation} />;
}

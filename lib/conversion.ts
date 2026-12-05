import { createWhatsAppLeadFormUrl } from "@/lib/site-config";

export type LeadType = "emergency" | "maintenance" | "diagnostic";

export type ConversionContext = {
  service?: string;
  commune?: string;
  sector?: string;
  sourcePath?: string;
};

export const leadTypeLabels: Record<LeadType, string> = {
  emergency: "Emergencia sanitaria",
  maintenance: "Mantención preventiva",
  diagnostic: "Diagnóstico o videoinspección",
};

const leadMessages: Record<LeadType, string> = {
  emergency: "Hola, necesito atención de Hidrourgencias por una emergencia sanitaria.",
  maintenance: "Hola, necesito solicitar una evaluación de mantención preventiva.",
  diagnostic: "Hola, necesito solicitar una evaluación de diagnóstico o videoinspección sanitaria.",
};

function contextLines(type: LeadType, context: ConversionContext) {
  return [
    `Tipo de solicitud: ${leadTypeLabels[type]}`,
    context.service ? `Servicio: ${context.service}` : "",
    context.commune ? `Comuna: ${context.commune}` : "",
    context.sector ? `Sector: ${context.sector}` : "",
    context.sourcePath ? `URL: https://hidrourgencias.cl${context.sourcePath}` : "",
  ].filter(Boolean);
}

export function buildConversionMessage(type: LeadType, context: ConversionContext = {}) {
  const lines = contextLines(type, context);
  return lines.length ? `${leadMessages[type]}\n\n${lines.join("\n")}` : leadMessages[type];
}

export function createContextualWhatsAppUrl(type: LeadType, context: ConversionContext = {}) {
  return createWhatsAppLeadFormUrl(buildConversionMessage(type, context));
}

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;

export function carryCampaignToContact(url: string, search: string) {
  const [path, hash] = url.split("#");
  const params = new URLSearchParams(hash);
  const campaign = new URLSearchParams(search);
  for (const key of campaignKeys) {
    const value = campaign.get(key);
    if (value) params.set(key, value.slice(0, 200));
  }
  return path + "#" + params.toString();
}
const campaignStorageKey = "hidrourgencias_campaign";
let activeCampaign: Record<string, string> | undefined;

function readStoredCampaign(): Record<string, string> {
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem(campaignStorageKey) ?? "{}");
    if (typeof stored !== "object" || stored === null) return {};
    const campaign: Record<string, string> = {};
    for (const key of campaignKeys) {
      const value = (stored as Record<string, unknown>)[key];
      if (typeof value === "string" && value) campaign[key] = value;
    }
    return campaign;
  } catch {
    return {};
  }
}

export function captureCampaignParams() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const contactContext = window.location.pathname === "/contacto" ? new URLSearchParams(window.location.hash.slice(1)) : null;
  const campaign: Record<string, string> = {};
  for (const key of campaignKeys) {
    const value = params.get(key) ?? contactContext?.get(key);
    if (value) campaign[key] = value.slice(0, 200);
  }
  if (!Object.keys(campaign).length) return;

  activeCampaign = campaign;
  try {
    window.sessionStorage.setItem(campaignStorageKey, JSON.stringify(campaign));
  } catch {
    // Attribution remains available in memory for the current page.
  }
}

export function trackCommercialEvent(
  event: string,
  properties: Record<string, string | undefined> = {},
) {
  if (typeof window === "undefined") return;
  const campaign = activeCampaign ?? readStoredCampaign();
  const payload = Object.fromEntries(
    Object.entries({ ...properties, ...campaign, page_path: window.location.pathname }).filter(([, value]) => value),
  );
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...payload });
  if (process.env.NEXT_PUBLIC_PREVIEW_SAFETY !== "1" && typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Form events contain only an allowlisted flow and stage, never field/campaign data.
 * gtag already queues in dataLayer; use one transport to avoid duplicate events.
 */
export function trackCommercialFormEvent(
  event: "commercial_form_open" | "commercial_whatsapp_click",
  mode: "urgent" | "quote",
) {
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_PREVIEW_SAFETY === "1") return;
  const payload = { form_type: mode, contact_stage: event === "commercial_form_open" ? "form_open" : "whatsapp_click" };
  try {
    if (typeof window.gtag === "function") window.gtag("event", event, payload);
    else {
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event, ...payload });
    }
  } catch { /* Tracking must never block contact or read stored personal data. */ }
}

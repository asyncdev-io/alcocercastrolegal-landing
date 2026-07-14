import { siteConfig } from "@/lib/site-config";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hola, me gustaría recibir orientación sobre mi caso.";

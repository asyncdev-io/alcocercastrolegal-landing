/**
 * Single source of truth for client data that is still PENDING.
 * Every value marked "TODO: pending from client" must be replaced with the
 * real data before the site is published.
 */
export const siteConfig = {
  firmName: "Consultoría Alcocer Castro",
  tagline: "Despacho de asesoría legal y contable · México",

  // TODO: pending from client — real WhatsApp number (E.164 digits, no "+")
  whatsappNumber: "521XXXXXXXXXX",

  // TODO: pending from client — real Calendly (or booking) link
  calendlyUrl: "https://calendly.com/PENDIENTE",

  // TODO: pending from client — professional email (suggested by the brief)
  email: "contacto@alcocercastro.mx",

  // TODO: pending from client — register domain (suggested: alcocercastro.mx)
  domain: "alcocercastro.mx",

  // TODO: pending from client — bank, account holder and CLABE for transfers
  bank: {
    name: "PENDIENTE",
    holder: "PENDIENTE",
    clabe: "PENDIENTE",
  },

  // TODO: pending from client — Mercado Pago (or gateway) payment link
  paymentLink: "",
} as const;

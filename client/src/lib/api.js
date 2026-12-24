import { SITE_INFO } from "../data/siteData";

export function getWhatsAppUrl(
  message = "Hello Hafsa International Travels Link. I would like to know more about your services.",
) {
  const number = SITE_INFO.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

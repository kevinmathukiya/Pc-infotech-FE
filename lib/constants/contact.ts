const rawPhone = (process.env.NEXT_PUBLIC_CONTACT_PHONE || "").replace(/\D/g, "");
const tenDigits = rawPhone.length >= 10 ? rawPhone.slice(-10) : rawPhone;

export const CONTACT_INFO = {
  phone: tenDigits,
  formattedPhone: tenDigits.length === 10 ? `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}` : rawPhone,
  whatsappNumber: tenDigits.length === 10 ? `91${tenDigits}` : rawPhone,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "pcinfotech2014@gmail.com",
  whatsappChannelUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL ||
    "https://whatsapp.com/channel/0029VaAzFCmF1YlULzcr8B2O",
};

export function getWhatsAppLink(message?: string): string {
  const baseUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

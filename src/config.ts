export const WHATSAPP_NUMBER = '94755605751';
export const DISPLAY_PHONE = '+94 75 560 5751';
export const CONTACT_EMAIL = 'malantours.srilanka@gmail.com';
export const WHATSAPP_MESSAGE =
  "Hi Malan! I found you through your website and I'd like to plan a trip around Sri Lanka.";

export function whatsappUrl(text: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

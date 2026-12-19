import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/config';

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Malan on WhatsApp"
      className="animate-pulse-soft fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

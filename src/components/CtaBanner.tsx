import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/config';
import { useReveal } from '@/hooks/useReveal';

export function CtaBanner() {
  const ref = useReveal();

  return (
    <section ref={ref} className="reveal px-5 py-16 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-lagoon-700 px-6 py-14 text-center shadow-2xl shadow-lagoon-900/30 sm:px-12">
        <div
          aria-hidden
          className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-lagoon-500/40 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-mango-400/25 blur-3xl"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Ready to plan your trip?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-lagoon-100">
            Send me your dates and a few ideas, and I&apos;ll put together a tailored plan with a clear quote.
          </p>
          <a
            href={whatsappUrl(
              "Hi Malan! I'd like a tour quote. My dates and group size are: "
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-display text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <MessageCircle className="h-5 w-5" />
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

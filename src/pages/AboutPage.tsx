import { MessageCircle } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { useReveal } from '@/hooks/useReveal';
import { whatsappUrl } from '@/config';

const PORTRAIT_IMG = '/IMG-20261213-WA0017.jpg';

export function AboutPage() {
  const introReveal = useReveal();

  return (
    <div className="pt-24">
      {/* Intro */}
      <section className="bg-white px-5 py-14 lg:px-8 lg:py-20">
        <div
          ref={introReveal}
          className="reveal mx-auto flex max-w-5xl flex-col items-center gap-8 md:flex-row md:items-center md:gap-10"
        >
          <img
            src={PORTRAIT_IMG}
            alt="Malan, your guide and host at Malan Tours"
            className="h-44 w-44 rounded-[1.5rem] object-cover object-[center_25%] shadow-2xl shadow-lagoon-950/20 sm:h-52 sm:w-52"
          />

          <div className="max-w-2xl text-center md:text-left">
            <h1 className="font-display text-3xl font-extrabold leading-tight text-lagoon-950 sm:text-4xl">
              Meet Malan
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-lagoon-700 sm:text-xl">
              Your local friend and guide on the road
            </p>
            <p className="mt-6 text-base leading-relaxed text-lagoon-950/70">
              Ayubowan! I&apos;m Malan, founder and guide at Malan Tours.
            </p>
            <p className="mt-4 text-base leading-relaxed text-lagoon-950/70">
              For more than 13 years, I have been helping travellers from around
              the world fall in love with my home country. Until now, almost all
              of my guests have found me through word-of-mouth recommendations,
              with friends telling friends and families returning for a second
              visit.
            </p>
            <p className="mt-4 text-base leading-relaxed text-lagoon-950/70">
              I am passionate about integrating local, family-run experiences
              to offer an authentic look at the island while supporting local
              communities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-lagoon-950/70">
              I offer private, tailor-made tours for solo travellers, couples,
              and families, travelling in an air-conditioned car or mini-bus
              with me as your driver and guide throughout, including airport
              pickup and drop-off.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 font-display text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" />
              Say hello on WhatsApp
            </a>
          </div>
        </div>

        <p className="reveal mx-auto mt-14 max-w-2xl text-center font-display text-lg font-bold leading-relaxed text-lagoon-900">
          When you book with Malan Tours, you aren&apos;t just hiring a driver;
          you&apos;re gaining a reliable local host who wants to make sure
          you leave Sri Lanka with unforgettable memories.
        </p>
      </section>

      <CtaBanner />
    </div>
  );
}

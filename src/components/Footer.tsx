import { Phone, Mail, Facebook, Instagram, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { whatsappUrl, DISPLAY_PHONE, CONTACT_EMAIL } from '@/config';

export function Footer() {
  return (
    <footer className="bg-lagoon-950 px-5 pb-10 pt-14 text-lagoon-100 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-lagoon-300">
              Private tours by a trusted local driver and guide.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-[0.2em] text-mango-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['#home', 'Home'],
                ['#about', 'About me'],
                ['#tours', 'Plan your trip'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-lagoon-300 transition hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-[0.2em] text-mango-300">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-lagoon-300 transition hover:text-white"
                >
                  <MapPin className="h-4 w-4 text-lagoon-400" />
                  Colombo and island-wide, Sri Lanka
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-lagoon-300 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 text-lagoon-400" />
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 text-lagoon-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 text-lagoon-400" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/malan.tours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-lagoon-300 transition hover:text-white"
                >
                  <Facebook className="h-4 w-4 text-lagoon-400" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/malantours_srilanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-lagoon-300 transition hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-lagoon-400" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-lagoon-400">
          © {new Date().getFullYear()} Malan Tours · Ayubowan and safe travels
        </div>
      </div>
    </footer>
  );
}

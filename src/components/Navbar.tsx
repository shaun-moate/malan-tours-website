import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { whatsappUrl } from '@/config';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About me', href: '#about' },
  { label: 'Plan your trip', href: '#tours' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({
  active,
  isHome,
}: {
  active: string;
  isHome: boolean;
}) {
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(!isHome || window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-md shadow-lagoon-950/5 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="group hidden shrink-0 md:block" aria-label="Malan Tours home">
          <BrandLogo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === link.href
                  ? scrolled
                    ? 'bg-lagoon-100 text-lagoon-800'
                    : 'bg-white/20 text-white'
                  : scrolled
                    ? 'text-lagoon-950/70 hover:bg-lagoon-50 hover:text-lagoon-800'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex items-center gap-2 rounded-full bg-mango-400 px-4 py-2 text-sm font-bold text-lagoon-950 shadow-md shadow-mango-500/30 transition hover:-translate-y-0.5 hover:bg-mango-300"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        <a href="#home" className="group shrink-0 md:hidden" aria-label="Malan Tours home">
          <BrandLogo />
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`flex h-10 w-10 items-center justify-center rounded-xl md:hidden ${
            scrolled ? 'bg-lagoon-100 text-lagoon-800' : 'bg-white/20 text-white'
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-5 mb-4 rounded-2xl bg-white p-2 shadow-xl md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                active === link.href
                  ? 'bg-lagoon-50 text-lagoon-800'
                  : 'text-lagoon-950/75 hover:bg-lagoon-50'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-mango-400 px-4 py-3 text-sm font-bold text-lagoon-950"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Malan
          </a>
        </div>
      )}
    </header>
  );
}

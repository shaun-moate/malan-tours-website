import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ToursPage } from '@/pages/ToursPage';
import { FaqPage } from '@/pages/FaqPage';

type PageId = '#home' | '#about' | '#tours' | '#faq';

const PAGES: { id: PageId; render: () => JSX.Element }[] = [
  { id: '#home', render: () => <HomePage /> },
  { id: '#about', render: () => <AboutPage /> },
  { id: '#tours', render: () => <ToursPage /> },
  { id: '#faq', render: () => <FaqPage /> },
];

function getPage(): PageId {
  const hash = window.location.hash as PageId;
  return PAGES.some((p) => p.id === hash) ? hash : '#home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(getPage);
  const [activeNav, setActiveNav] = useState<string>('#home');

  useEffect(() => {
    const onHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveNav(page);
  }, [page]);

  const active = PAGES.find((p) => p.id === page) ?? PAGES[0];

  return (
    <div className="min-h-screen bg-white">
      <Navbar active={activeNav} isHome={page === '#home'} />
      {active.render()}
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

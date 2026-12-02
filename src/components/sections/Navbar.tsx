import { useEffect, useRef, useState } from 'react';
import { BedDouble, Calendar, Coffee, Menu, X } from 'lucide-react';

const links = [
  { label: 'Concept', href: '#discover' },
  { label: 'Stay', href: '#stay' },
  { label: 'Coffee Lab', href: '#coffee' },
  { label: 'Co-Work', href: '#work' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    if (drawerRef.current && !drawerRef.current.open) {
      drawerRef.current.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto h-16 px-4 sm:px-6 rounded-full flex items-center justify-between gap-4 border transition-colors duration-300 ${
            scrolled
              ? 'bg-[#1A1614]/95 border-[#D96A36]/35 shadow-2xl backdrop-blur-md'
              : 'bg-[#1A1614]/82 border-white/15 shadow-lg backdrop-blur-md'
          }`}
        >
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FAF8F5] min-h-[44px] inline-flex items-center"
          >
            Blanket<span className="text-[#D96A36]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-[#FAF8F5]/80 hover:text-[#D96A36] transition-colors min-h-[44px] inline-flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#D96A36] text-[#1A1614] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#e57c4a] transition-colors"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="bh-mobile-drawer"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#FAF8F5] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="bh-mobile-drawer"
        ref={drawerRef}
        closedby="any"
        data-lenis-prevent
        aria-label="Mobile navigation"
        className="bh-drawer"
        onCancel={closeDrawer}
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="flex flex-col justify-between min-h-full p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <span className="font-display text-2xl font-bold text-[#FAF8F5]">
              Blanket<span className="text-[#D96A36]">.</span>
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-2" aria-label="Mobile directory">
            {[...links, { label: 'Book Stay / Pass', href: '#book' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                className="py-3 border-b border-white/10 font-display text-2xl text-[#FAF8F5] hover:text-[#D96A36] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-5 text-xs text-white/65">
            <p className="uppercase tracking-[0.2em] text-[#D96A36] font-semibold mb-1">
              Ilagan City, Isabela
            </p>
            <p>Boutique Rooms · Specialty Pour-Overs · Creative Co-Work</p>
          </div>
        </div>
      </dialog>

      <nav className="bh-handheld-dock" aria-label="Handheld quick hotel actions">
        <a href="#stay" className="bh-dock-item">
          <BedDouble className="w-4 h-4" />
          <span>Stay</span>
        </a>
        <a href="#coffee" className="bh-dock-item">
          <Coffee className="w-4 h-4" />
          <span>Coffee Lab</span>
        </a>
        <a href="#book" className="bh-dock-item bh-dock-item--cta">
          <Calendar className="w-4 h-4" />
          <span>Book</span>
        </a>
      </nav>
    </>
  );
}

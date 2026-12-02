import { ArrowUp, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1A1614] text-[#FAF8F5]/70 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <a href="#top" className="font-display text-3xl font-bold text-white">
              Blanket<span className="text-[#D96A36]">.</span>
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              Boutique hotel, specialty coffee lab, and creative co-working lounge redefining hospitality in Ilagan City, Isabela.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#E88B5D] font-bold mb-3">
              Explore
            </h4>
            <ul className="space-y-1.5 text-sm">
              <li><a href="#discover" className="hover:text-white transition-colors min-h-[36px] inline-flex items-center">Our Concept</a></li>
              <li><a href="#stay" className="hover:text-white transition-colors min-h-[36px] inline-flex items-center">Accommodations</a></li>
              <li><a href="#coffee" className="hover:text-white transition-colors min-h-[36px] inline-flex items-center">Coffee Lab</a></li>
              <li><a href="#work" className="hover:text-white transition-colors min-h-[36px] inline-flex items-center">Co-Work Lounge</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#E88B5D] font-bold mb-3">
              Visit Us
            </h4>
            <p className="inline-flex items-center gap-2 text-white/85">
              <MapPin className="w-4 h-4 text-[#D96A36] shrink-0" />
              Ilagan City, Isabela, Philippines
            </p>
            <p className="text-white/65">Coffee Lab Open Daily · 7:00 AM – 10:00 PM</p>
            <p className="text-white/65">Hotel Check-In · 2:00 PM | Check-Out · 12:00 NN</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {new Date().getFullYear()} Blanket Hotel &amp; Coffee Lab. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/15 text-white/80 hover:border-[#D96A36] hover:text-[#E88B5D] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

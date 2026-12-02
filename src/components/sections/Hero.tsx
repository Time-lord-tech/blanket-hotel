import { ArrowRight, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#1A1614] text-[#FAF8F5]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero.png"
          alt="Blanket Hotel and Coffee Lab minimalist sanctuary in Ilagan City"
          width={1600}
          height={1000}
          fetchPriority="high"
          loading="eager"
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-[#1A1614]/45 to-[#1A1614]/25" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#D96A36]/50 text-xs uppercase tracking-[0.2em] text-[#F4C4A8] mb-6 backdrop-blur-sm">
            <Coffee className="w-3.5 h-3.5 shrink-0" />
            Boutique Hotel &amp; Coffee Lab · Ilagan City
          </span>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.98] text-white mb-6">
            Rest &amp; <span className="italic text-[#E88B5D]">Roast.</span>
          </h1>

          <p className="text-base sm:text-xl text-[#FAF8F5]/85 leading-relaxed mb-8 max-w-xl">
            A hybrid architectural sanctuary in the heart of Ilagan City, Isabela. Minimalist suites upstairs, precision single-origin coffee and co-work culture downstairs.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#stay"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#D96A36] text-[#1A1614] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] hover:bg-[#e57c4a] transition-colors"
            >
              <span>Explore Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#coffee"
              className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full border border-white/35 bg-white/5 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-[#1A1614] transition-colors"
            >
              View Coffee Lab
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

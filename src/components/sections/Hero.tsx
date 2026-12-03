import { ArrowRight } from 'lucide-react';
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
          transition={{ duration: 0.75 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.98] text-white mb-6">
            Rest &amp; Roast.
          </h1>

          <p className="text-base sm:text-xl text-[#FAF8F5]/85 leading-relaxed mb-8 max-w-xl">
            Boutique hotel and specialty coffee lab in Ilagan City, Isabela. Minimalist suites upstairs, single-origin espresso and co-work downstairs.
          </p>

          <div>
            <a
              href="#stay"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#D96A36] text-[#1A1614] text-sm font-bold hover:bg-[#e57c4a] transition-colors"
            >
              <span>Explore rooms</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

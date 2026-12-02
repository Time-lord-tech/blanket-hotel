import { ArrowRight } from 'lucide-react';

export default function StorySection() {
  return (
    <section id="discover" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[#A84A1E] font-bold">
            Our Concept
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#2C2623] leading-tight">
            Designed for the modern nomad.
          </h2>
          <p className="text-lg text-[#2C2623]/75 leading-relaxed">
            We stripped away the stiff traditional hotel lobby and replaced it with a specialty coffee bar and creative living room.
          </p>
          <p className="text-base text-[#2C2623]/80 leading-relaxed">
            Blanket Hotel isn&apos;t just a place to sleep — it&apos;s built for deep creative sessions, warm conversations, and waking up to freshly dialed-in espresso. Our upstairs suites stay serenely quiet while the ground floor hums with Ilagan&apos;s best brews.
          </p>
          <a
            href="#stay"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#A84A1E] hover:text-[#2C2623] transition-colors pt-2 min-h-[44px]"
          >
            <span>View Accommodations</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#2C2623]/10 aspect-[4/3] bg-[#1A1614]">
            <img
              src="/assets/blanket/lobby-ai.png"
              alt="Blanket Hotel warm minimalist lobby and coffee bar lounge"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

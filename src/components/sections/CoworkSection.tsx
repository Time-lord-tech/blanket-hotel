import { CheckCircle2, Laptop, Wifi } from 'lucide-react';

type CoworkSectionProps = {
  onSelectCowork: () => void;
};

export default function CoworkSection({ onSelectCowork }: CoworkSectionProps) {
  return (
    <section id="work" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#2C2623]/10 aspect-[4/3] bg-[#1A1614]">
            <img
              src="/assets/blanket/restaurant-ai.png"
              alt="Blanket Hotel co-working lounge and sunlit communal tables"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#A84A1E] font-bold">
            <Laptop className="w-4 h-4" />
            Creative Co-Work Lounge
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#2C2623] leading-tight">
            Built for focus, fuel, and flow.
          </h2>
          <p className="text-base sm:text-lg text-[#2C2623]/78 leading-relaxed">
            Whether you&apos;re staying overnight or dropping in for the afternoon, our ground-floor lounge combines dedicated fiber connectivity, power at every seat, and barista service right to your desk.
          </p>

          <ul className="space-y-3 text-sm sm:text-base text-[#2C2623]/85 pt-2">
            {[
              'Dedicated 300 Mbps fiber line with backup power',
              'Complimentary house pour-over or cold brew with Day Pass (₱390)',
              'Quiet acoustic corners for client video calls',
              'Free lounge access for all overnight Blanket Hotel guests',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#A84A1E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectCowork();
                document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="min-h-[48px] px-7 rounded-full bg-[#1A1614] text-[#FAF8F5] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#A84A1E] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Wifi className="w-4 h-4 text-[#D96A36]" />
              Reserve Day Pass
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

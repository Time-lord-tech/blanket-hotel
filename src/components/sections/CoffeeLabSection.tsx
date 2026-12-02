import { signatureBrews } from '../../data/blanketData';

export default function CoffeeLabSection() {
  return (
    <section id="coffee" className="py-20 sm:py-28 bg-[#1A1614] text-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#E88B5D] font-bold mb-2">
              The Coffee Lab
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              Precision brews, roasted slow.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md">
            Dialed in daily by our Ilagan baristas using single-origin beans, oat emulsions, and slow-steeped cold extraction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureBrews.map((brew) => (
            <article
              key={brew.id}
              className="rounded-3xl bg-white/[0.04] border border-white/12 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={brew.img}
                  alt={brew.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-display text-2xl text-white">{brew.title}</h3>
                    <span className="font-semibold text-[#E88B5D] shrink-0">{brew.price}</span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-3">
                    {brew.notes}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed">{brew.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

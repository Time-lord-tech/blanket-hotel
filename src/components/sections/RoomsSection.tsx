import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Maximize2, Users, X } from 'lucide-react';
import { blanketRooms, type BlanketRoom } from '../../data/blanketData';

type RoomsSectionProps = {
  onSelectRoom: (roomName: string) => void;
};

export default function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  const [activeRoom, setActiveRoom] = useState<BlanketRoom | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = (room: BlanketRoom) => {
    setActiveRoom(room);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeModal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveRoom(null);
  };

  const handleBookRoom = (name: string) => {
    onSelectRoom(name);
    closeModal();
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="stay" className="py-20 sm:py-28 bg-[#ECE6DC]">
      <div id="rooms" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#A84A1E] font-bold mb-2">
              Accommodations
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2C2623]">
              Minimalist sanctuaries for restful stays.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#2C2623]/75 max-w-md">
            Every stay includes complimentary specialty coffee vouchers and high-speed fiber Wi-Fi across both rooms and lounge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blanketRooms.map((room) => (
            <article
              key={room.id}
              className="rounded-3xl bg-[#FAF8F5] border border-[#2C2623]/10 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1614]">
                <img
                  src={room.img}
                  alt={`${room.name} at Blanket Hotel`}
                  width={900}
                  height={675}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1A1614]/88 text-[#F4C4A8] text-[11px] uppercase tracking-wider font-semibold">
                  {room.tag}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl text-[#2C2623]">{room.name}</h3>
                    <span className="text-base font-bold text-[#A84A1E] shrink-0">
                      {room.rate}
                      <span className="text-xs font-normal text-[#2C2623]/65">/nt</span>
                    </span>
                  </div>
                  <p className="text-sm text-[#2C2623]/75 leading-relaxed mb-4">
                    {room.summary}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[#2C2623]/70 border-t border-[#2C2623]/10 pt-3">
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-[#A84A1E]" /> {room.size}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#A84A1E]" /> {room.guests}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openModal(room)}
                    className="min-h-[44px] rounded-full border border-[#2C2623]/25 text-xs font-semibold uppercase tracking-wider text-[#2C2623] hover:bg-[#2C2623] hover:text-white transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBookRoom(room.name)}
                    className="min-h-[44px] rounded-full bg-[#1A1614] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider hover:bg-[#A84A1E] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Reserve <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        data-lenis-prevent
        aria-labelledby="bh-room-dialog-title"
        className="bh-modal"
        onCancel={closeModal}
        onClose={() => setActiveRoom(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {activeRoom && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E88B5D] font-semibold">
                  {activeRoom.tag} · {activeRoom.size}
                </p>
                <h3 id="bh-room-dialog-title" className="font-display text-2xl sm:text-3xl text-white mt-1">
                  {activeRoom.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close room preview"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#1A1614] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl overflow-hidden aspect-[16/9]">
              <img src={activeRoom.img} alt={activeRoom.name} className="w-full h-full object-cover" />
            </div>

            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              {activeRoom.summary}
            </p>

            <ul className="mt-5 space-y-2 text-sm text-white/85">
              {activeRoom.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D96A36] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs uppercase tracking-widest text-white/55 block">Nightly Rate</span>
                <span className="font-display text-2xl text-white">{activeRoom.rate}</span>
              </div>
              <button
                type="button"
                onClick={() => handleBookRoom(activeRoom.name)}
                className="min-h-[46px] px-6 rounded-full bg-[#D96A36] text-[#1A1614] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#e57c4a] transition-colors cursor-pointer"
              >
                Book {activeRoom.name}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

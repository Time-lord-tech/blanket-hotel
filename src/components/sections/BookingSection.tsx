import { useState } from 'react';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { blanketRooms } from '../../data/blanketData';

type BookingSectionProps = {
  selectedOption: string;
  onSelectOption: (val: string) => void;
};

export default function BookingSection({
  selectedOption,
  onSelectOption,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setConfirmed(true);
  };

  return (
    <section id="book" className="py-20 sm:py-28 bg-[#ECE6DC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#2C2623]/12 shadow-xl p-6 sm:p-10 md:p-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#A84A1E] font-bold mb-2">
              Reservations &amp; Passes
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#2C2623]">
              Reserve Your Bed or Brew Table
            </h2>
            <p className="text-sm sm:text-base text-[#2C2623]/72 mt-3">
              Book an overnight minimalist suite or a full-day Coffee Lab co-work pass directly with our Ilagan front desk.
            </p>
          </div>

          {confirmed ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#1A1614] text-[#FAF8F5] p-7 sm:p-9 text-center space-y-4"
            >
              <CheckCircle2 className="w-11 h-11 text-[#D96A36] mx-auto" />
              <h3 className="font-display text-2xl sm:text-3xl text-white">
                Request Logged, {name}.
              </h3>
              <p className="text-sm sm:text-base text-white/80 max-w-md mx-auto">
                Our Ilagan City concierge has recorded your request for{' '}
                <strong className="text-white">{selectedOption}</strong> on{' '}
                <strong className="text-[#F4C4A8]">{date}</strong> ({guests}{' '}
                {guests === '1' ? 'guest' : 'guests'}) and will follow up at{' '}
                <strong className="text-white">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  setNotes('');
                }}
                className="min-h-[44px] px-6 rounded-full bg-[#D96A36] text-[#1A1614] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#e57c4a] cursor-pointer"
              >
                New Reservation Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bh-name" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="bh-name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="bh-input"
                  />
                </div>
                <div>
                  <label htmlFor="bh-email" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="bh-email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    enterKeyHint="next"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="bh-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="bh-option" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                    Stay or Pass
                  </label>
                  <select
                    id="bh-option"
                    value={selectedOption}
                    onChange={(e) => onSelectOption(e.target.value)}
                    className="bh-select"
                  >
                    {blanketRooms.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.name} ({r.rate}/nt)
                      </option>
                    ))}
                    <option value="Co-Work Day Pass (₱390)">
                      Co-Work Day Pass (₱390)
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bh-date" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="bh-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bh-input"
                  />
                </div>

                <div>
                  <label htmlFor="bh-guests" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                    Guests
                  </label>
                  <select
                    id="bh-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="bh-select"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bh-notes" className="block text-xs uppercase tracking-[0.16em] text-[#2C2623]/75 font-bold mb-1.5">
                  Notes or Coffee Preferences (Optional)
                </label>
                <textarea
                  id="bh-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Check-in time, extra nights, or preferred brew style..."
                  className="bh-textarea"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-full bg-[#1A1614] text-[#FAF8F5] text-xs sm:text-sm font-bold uppercase tracking-[0.18em] hover:bg-[#A84A1E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#D96A36]" />
                <span>Send Reservation Request</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import StorySection from './components/sections/StorySection';
import RoomsSection from './components/sections/RoomsSection';
import CoffeeLabSection from './components/sections/CoffeeLabSection';
import CoworkSection from './components/sections/CoworkSection';
import BookingSection from './components/sections/BookingSection';
import Footer from './components/sections/Footer';
import { blanketRooms } from './data/blanketData';

export default function App() {
  const [selectedBookingOption, setSelectedBookingOption] = useState(
    blanketRooms[1].name
  );

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2C2623]">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <RoomsSection onSelectRoom={setSelectedBookingOption} />
        <CoffeeLabSection />
        <CoworkSection
          onSelectCowork={() =>
            setSelectedBookingOption('Co-Work Day Pass (₱390)')
          }
        />
        <BookingSection
          selectedOption={selectedBookingOption}
          onSelectOption={setSelectedBookingOption}
        />
      </main>
      <Footer />
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import { Anchor, ArrowRight, ArrowUpRight, Coffee, Crosshair } from 'lucide-react';
import ThemeCustomizer from './ThemeCustomizer';

const signatureBrews = [
  { 
    id: 1, 
    title: 'The Signature Pour', 
    desc: 'Ethiopian single origin, hand-poured over ice. Notes of jasmine and dark chocolate.',
    price: '₱220',
    img: '/assets/drink-1.png'
  },
  { 
    id: 2, 
    title: 'Burnt Copper Latte', 
    desc: 'Espresso with oat milk and a touch of house-made burnt cinnamon syrup.',
    price: '₱180',
    img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: 3, 
    title: 'Iced Velvet', 
    desc: 'Cold brew shaken with sweet cream and a dash of sea salt.',
    price: '₱190',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80'
  }
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check if nav is over a dark section (like hero or menu section)
    const handleObserver = () => {
      const darkSections = document.querySelectorAll('.bg-dark');
      const observer = new IntersectionObserver((entries) => {
        const anyVisible = entries.some(e => e.isIntersecting);
        setIsDark(anyVisible);
      }, { rootMargin: '-40px 0px -90% 0px' });
      
      darkSections.forEach(s => observer.observe(s));
      return () => observer.disconnect();
    };
    const cleanup = handleObserver();
    return cleanup;
  }, []);

  return (
    <div className="nav-wrapper">
      <nav className={`nav-glass ${isDark ? 'dark-mode' : ''}`}>
        <a href="#" className="nav-logo">
          Blanket.
        </a>
        <div className="nav-links">
          <a href="#stay" className="nav-link">Stay</a>
          <a href="#coffee" className="nav-link">Coffee Lab</a>
          <a href="#work" className="nav-link">Work</a>
        </div>
        <a href="#book" className="btn-primary">
          Book Now
        </a>
      </nav>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section className="hero bg-dark" ref={ref}>
      <motion.img 
        style={{ y }}
        src="/assets/hero.png" 
        alt="Blanket Hotel Coffee Shop" 
        className="hero-img"
      />
      <div className="hero-overlay" />
      
      <div className="hero-content">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-badge">Boutique Hotel & Coffee Lab</div>
          <h1>Rest & Roast.</h1>
          <p>A hybrid space in the heart of Ilagan City. We provide the bed, we provide the brew.</p>
          <a href="#discover" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
            Discover Blanket <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="discover" className="section container">
      <div className="story-grid">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">Our Concept</div>
          <h2 className="section-title">Designed for the modern nomad.</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
            We stripped away the traditional hotel lobby and replaced it with a world-class coffee bar. 
          </p>
          <p style={{ marginBottom: '2rem' }}>
            Blanket Hotel isn't just about sleeping. It's about social friction, deep work sessions, and waking up to the smell of freshly roasted espresso. Our rooms are minimalist sanctuaries, and our ground floor is the beating creative heart of the city.
          </p>
          <a href="#rooms" className="nav-link" style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-copper)' }}>
            View Accommodations <ArrowRight size={16} />
          </a>
        </motion.div>
        
        <motion.div 
           className="story-img-container"
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <img src="/assets/room-1.png" alt="Boutique Room" style={{ width: '100%', display: 'block' }} />
        </motion.div>
      </div>
    </section>
  );
}

function CoffeeLab() {
  return (
    <section id="coffee" className="menu-section bg-dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">The Coffee Lab</div>
          <h2 className="section-title text-light">Precision brews.</h2>
        </motion.div>

        <div className="menu-grid">
          {signatureBrews.map((brew, idx) => (
            <motion.div 
              key={brew.id}
              className="menu-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <img src={brew.img} alt={brew.title} className="menu-img" />
              <div className="menu-card-header">
                <h4>{brew.title}</h4>
                <div className="price">{brew.price}</div>
              </div>
              <p>{brew.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer bg-dark">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">Blanket.</span>
            <p>Boutique hotel and social coffee lab redefining hospitality in Ilagan City.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h5>Explore</h5>
              <ul>
                <li><a href="#stay">Stay</a></li>
                <li><a href="#coffee">Coffee Lab</a></li>
                <li><a href="#work">Co-work</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <ul>
                <li><a href="#">Ilagan City, Isabela</a></li>
                <li><a href="#">+63 917 123 4567</a></li>
                <li><a href="#">hello@blankethotel.com</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Social</h5>
              <ul>
                <li><a href="#">Instagram <ArrowUpRight size={14} style={{ display:'inline' }}/></a></li>
                <li><a href="#">Facebook <ArrowUpRight size={14} style={{ display:'inline' }}/></a></li>
              </ul>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', opacity: 0.5, fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} Blanket Hotel & Coffee. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    }
  }, []);

  return (
    <>
      <ThemeCustomizer />
      <Nav />
      <Hero />
      <Story />
      <CoffeeLab />
      <Footer />
    </>
  );
}

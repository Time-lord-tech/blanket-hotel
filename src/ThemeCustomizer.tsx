import { useState, useEffect } from 'react';
import { Settings, X } from 'lucide-react';

// Themes derived from awesome-design-md brand palettes
const THEMES = [
  { id: 'blanket',  name: 'Blanket',  accent: '#D96A36', bg: '#FAF8F5', dark: '#1A1614', text: '#2C2623', display: '"Playfair Display", serif', body: '"Outfit", sans-serif' },
  { id: 'vercel',   name: 'Vercel',   accent: '#ffffff', bg: '#0a0a0a', dark: '#0a0a0a', text: '#ffffff', display: '"Inter", sans-serif',        body: '"Inter", sans-serif' },
  { id: 'notion',   name: 'Notion',   accent: '#5645d4', bg: '#ffffff', dark: '#0a1530', text: '#1d1c1c', display: '"Inter", sans-serif',        body: '"Inter", sans-serif' },
  { id: 'spotify',  name: 'Spotify',  accent: '#1ed760', bg: '#121212', dark: '#030303', text: '#ffffff', display: '"Inter", sans-serif',        body: '"Inter", sans-serif' },
  { id: 'stripe',   name: 'Stripe',   accent: '#533afd', bg: '#ffffff', dark: '#1c1e54', text: '#0d253d', display: '"Inter", sans-serif',        body: '"Inter", sans-serif' },
  { id: 'linear',   name: 'Linear',   accent: '#5e6ad2', bg: '#010102', dark: '#0f1011', text: '#f7f8f8', display: '"Inter", sans-serif',        body: '"Inter", sans-serif' },
];

const set = (prop: string, val: string) =>
  document.documentElement.style.setProperty(prop, val);

export default function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);

  // GLOBAL
  const [accentColor, setAccentColor] = useState('#D96A36');
  const [bgColor, setBgColor]         = useState('#FAF8F5');
  const [textColor, setTextColor]     = useState('#2C2623');
  const [darkColor, setDarkColor]     = useState('#1A1614');

  // TYPOGRAPHY
  const [titleScale, setTitleScale]     = useState(1.00);
  const [bodyScale, setBodyScale]       = useState(1.00);
  const [hWeight, setHWeight]           = useState(500);
  const [lineHeight, setLineHeight]     = useState(1.60);
  const [letterSpacing, setLetterSpacing] = useState(0.00);

  // LAYOUT
  const [roundness, setRoundness]       = useState(1.00);
  const [sectionPad, setSectionPad]     = useState(1.00);

  // NAV
  const [navBlur, setNavBlur]           = useState(16);
  const [navOpacity, setNavOpacity]     = useState(0.70);

  // HERO
  const [heroDark, setHeroDark]         = useState(0.90);
  const [imgBrightness, setImgBrightness] = useState(0.80);

  // EFFECTS
  const [shadowScale, setShadowScale]   = useState(1.00);

  const [copied, setCopied] = useState(false);

  // Apply theme preset
  const applyTheme = (t: typeof THEMES[0]) => {
    setActiveTheme(t);
    setAccentColor(t.accent);
    setBgColor(t.bg);
    setTextColor(t.text);
    setDarkColor(t.dark);
    set('--accent-copper', t.accent);
    set('--bg-crema', t.bg);
    set('--text-primary', t.text);
    set('--bg-espresso', t.dark);
    set('--font-display', t.display);
    set('--font-body', t.body);
  };

  // Sync all controls to CSS on change
  useEffect(() => { set('--accent-copper', accentColor); }, [accentColor]);
  useEffect(() => { set('--bg-crema', bgColor); }, [bgColor]);
  useEffect(() => { set('--text-primary', textColor); }, [textColor]);
  useEffect(() => { set('--bg-espresso', darkColor); }, [darkColor]);
  useEffect(() => { set('--title-size-scale', titleScale.toString()); }, [titleScale]);
  useEffect(() => { set('--body-size-scale', bodyScale.toString()); }, [bodyScale]);
  useEffect(() => { set('--h-weight', hWeight.toString()); }, [hWeight]);
  useEffect(() => { set('--lh-body', lineHeight.toString()); }, [lineHeight]);
  useEffect(() => { set('--letter-spacing-offset', `${letterSpacing}em`); }, [letterSpacing]);
  useEffect(() => { set('--roundness-scale', roundness.toString()); }, [roundness]);
  useEffect(() => { set('--section-pad-scale', sectionPad.toString()); }, [sectionPad]);
  useEffect(() => { set('--nav-blur', `${navBlur}px`); }, [navBlur]);
  useEffect(() => { set('--nav-opacity', navOpacity.toString()); }, [navOpacity]);
  useEffect(() => { set('--hero-dark', heroDark.toString()); }, [heroDark]);
  useEffect(() => { set('--img-brightness', imgBrightness.toString()); }, [imgBrightness]);
  useEffect(() => { set('--shadow-scale', shadowScale.toString()); }, [shadowScale]);

  const reset = () => {
    applyTheme(THEMES[0]);
    setTitleScale(1); setBodyScale(1); setHWeight(500); setLineHeight(1.6); setLetterSpacing(0);
    setRoundness(1); setSectionPad(1); setNavBlur(16); setNavOpacity(0.7);
    setHeroDark(0.9); setImgBrightness(0.8); setShadowScale(1);
  };

  const bake = () => {
    const css = `:root {
  /* Colors */
  --accent-copper: ${accentColor};
  --bg-crema: ${bgColor};
  --text-primary: ${textColor};
  --bg-espresso: ${darkColor};

  /* Typography */
  --title-size-scale: ${titleScale};
  --body-size-scale: ${bodyScale};
  --h-weight: ${hWeight};
  --lh-body: ${lineHeight};
  --letter-spacing-offset: ${letterSpacing}em;

  /* Layout */
  --roundness-scale: ${roundness};
  --section-pad-scale: ${sectionPad};

  /* Nav */
  --nav-blur: ${navBlur}px;
  --nav-opacity: ${navOpacity};

  /* Hero */
  --hero-dark: ${heroDark};
  --img-brightness: ${imgBrightness};

  /* Effects */
  --shadow-scale: ${shadowScale};
}`;
    navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`tweak-panel ${isOpen ? 'open' : ''}`}>
      <button className="tweak-toggle" onClick={() => setIsOpen(o => !o)}>
        {isOpen ? <X size={18} /> : <Settings size={18} />}
      </button>

      <div className="tweak-head">
        <span className="tweak-title">TWEAK</span>
        <button className="icon-btn" onClick={() => setIsOpen(false)}><X size={12} /></button>
      </div>

      <div className="tweak-body">

        {/* THEMES */}
        <Sec label="THEME">
          <div className="theme-grid">
            {THEMES.map(t => (
              <button key={t.id} className={`theme-chip ${activeTheme.id === t.id ? 'active' : ''}`}
                onClick={() => applyTheme(t)} style={{ '--c': t.accent } as any}>
                <span className="chip-dot" />{t.name}
              </button>
            ))}
          </div>
        </Sec>

        {/* COLORS */}
        <Sec label="COLORS">
          <ColorRow label="Accent"     value={accentColor} onChange={setAccentColor} />
          <ColorRow label="Background" value={bgColor}     onChange={setBgColor} />
          <ColorRow label="Text"       value={textColor}   onChange={setTextColor} />
          <ColorRow label="Dark BG"    value={darkColor}   onChange={setDarkColor} />
        </Sec>

        {/* HEAD */}
        <Sec label="HEAD">
          <Slide label="Title Scale"    v={titleScale}    min={0.5} max={2}   step={0.01} unit="x"  set={setTitleScale} />
          <Slide label="Head Weight"    v={hWeight}       min={100} max={900} step={100}  unit=""   set={setHWeight} />
        </Sec>

        {/* BODY */}
        <Sec label="BODY">
          <Slide label="Body Scale"     v={bodyScale}     min={0.5} max={2}   step={0.01} unit="x"  set={setBodyScale} />
          <Slide label="Line Height"    v={lineHeight}    min={1}   max={2.5} step={0.05} unit=""   set={setLineHeight} />
          <Slide label="Letter Space"   v={letterSpacing} min={-0.1} max={0.3} step={0.01} unit="em" set={setLetterSpacing} fmt={(v:number)=>(v>=0?'+':'')+v.toFixed(2)} />
        </Sec>

        {/* LAYOUT */}
        <Sec label="LAYOUT">
          <Slide label="Roundness"      v={roundness}     min={0}   max={3}   step={0.05} unit="x"  set={setRoundness} />
          <Slide label="Section Pad"    v={sectionPad}    min={0.2} max={2}   step={0.05} unit="x"  set={setSectionPad} />
        </Sec>

        {/* NAV */}
        <Sec label="NAV">
          <Slide label="Blur"           v={navBlur}       min={0}   max={40}  step={1}    unit="px" set={setNavBlur} />
          <Slide label="Opacity"        v={navOpacity}    min={0.1} max={1}   step={0.05} unit=""   set={setNavOpacity} />
        </Sec>

        {/* HERO */}
        <Sec label="HERO">
          <Slide label="Overlay Dark"   v={heroDark}      min={0}   max={1}   step={0.05} unit=""   set={setHeroDark} />
          <Slide label="Img Brightness" v={imgBrightness} min={0.1} max={1}   step={0.05} unit=""   set={setImgBrightness} />
        </Sec>

        {/* EFFECTS */}
        <Sec label="EFFECTS">
          <Slide label="Shadow Scale"   v={shadowScale}   min={0}   max={3}   step={0.1}  unit="x"  set={setShadowScale} />
        </Sec>

      </div>

      <div className="tweak-foot">
        <button className="tweak-btn" onClick={reset}>RESET</button>
        <button className="tweak-btn accent" onClick={bake}>{copied ? '✓ COPIED' : 'BAKE'}</button>
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────
function Sec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="tweak-section">
      <div className="section-label">{label}</div>
      {children}
    </div>
  );
}

function Slide({ label, v, min, max, step, unit, set, fmt }: any) {
  const pct = ((v - min) / (max - min)) * 100;
  const display = fmt ? fmt(v) : (Number.isInteger(step) || step >= 1 ? Math.round(v) : v.toFixed(2));
  return (
    <div className="slider-row">
      <div className="slider-meta">
        <span>{label}</span>
        <span className="slider-val">{display}{unit}</span>
      </div>
      <input type="range" className="tweak-slider"
        min={min} max={max} step={step} value={v}
        onChange={e => set(parseFloat(e.target.value))}
        style={{ '--pct': `${pct}%` } as any}
      />
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="color-row">
      <label className="color-label">{label}</label>
      <div className="color-right">
        <span className="color-hex">{value}</span>
        <input type="color" className="color-input" value={value} onChange={e => onChange(e.target.value)} />
      </div>
    </div>
  );
}

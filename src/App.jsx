import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Showcase from './components/Slides.jsx';
import Print from './components/Print.jsx';
import Portfolio from './components/Portfolio.jsx';
import About from './components/About.jsx';
import Production from './components/Production.jsx';
import Contact from './components/Contact.jsx';
import Viewer from './components/Viewer.jsx';
import { SHOW, SHOW_TOTAL } from './data.js';

export default function App() {
  const [view, setView] = useState(null);
  const [paused, setPaused] = useState(false);
  const open = (title, list, i, more) => setView({ title, list, i, ...more });
  const still = paused || !!view;
  return (
    <div id="top" className={still ? 'paused' : ''}>
      <a className="skip" href="#main">ข้ามไปยังเนื้อหา</a>
      <Header />
      <main id="main">
        <Hero paused={paused} setPaused={setPaused} />
        <Showcase list={SHOW} total={SHOW_TOTAL} open={open} />
        <Print paused={still} />
        <Portfolio open={open} paused={still} />
        <About open={open} />
        <Production paused={still} />
        <Contact open={open} />
      </main>
      <Viewer view={view} setView={setView} />
    </div>
  );
}

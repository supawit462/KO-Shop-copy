import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { NAV } from '../data.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState('top');
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const [sky, setSky] = useState(null);
  const burger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const k = e => { if (e.key === 'Escape') { setOpen(false); burger.current.focus(); } };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setNow(e.target.dataset.nav)), { rootMargin: '-30% 0px -69%' });
    document.querySelectorAll('[data-nav]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // the page changes colour while the sky covers it
  useEffect(() => {
    if (!sky) return;
    const a = setTimeout(() => apply(sky), 600), b = setTimeout(() => setSky(null), 1750);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [sky]);

  const apply = t => {
    document.documentElement.dataset.theme = t;
    setTheme(t);
    try { localStorage.setItem('koshop-theme', t); } catch { /* private mode: the choice lasts for this visit */ }
  };
  const toggle = () => {
    const t = theme === 'dark' ? 'light' : 'dark';
    matchMedia('(prefers-reduced-motion: reduce)').matches ? apply(t) : setSky(t);
  };

  return (
    <>
      <header className="head">
        <a className="logo" href="#top" aria-label="KOSHOP FACTORY กลับขึ้นด้านบน"><img src="images/logo-script.png" alt="" width="366" height="126" /></a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="เมนูหลัก">
          {NAV.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={now === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}
        </nav>
        <button className="round" onClick={toggle} disabled={!!sky} aria-label={theme === 'dark' ? 'เปลี่ยนเป็นโหมดกลางวัน' : 'เปลี่ยนเป็นโหมดกลางคืน'}><Icon n={theme === 'dark' ? 'moon' : 'sun'} s={2} /></button>
        <button ref={burger} className="round burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}><Icon n={open ? 'close' : 'menu'} s={1.6} /></button>
      </header>
      {sky && <div className={`sky ${sky}`} role="status"><i /><p><small>KOSHOP FACTORY</small>{sky === 'dark' ? 'โหมดกลางคืน' : 'โหมดกลางวัน'}</p></div>}
    </>
  );
}

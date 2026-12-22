import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import Scene from './Scene.jsx';
import { STEPS, WHY, img, pad } from '../data.js';

export default function Production({ paused }) {
  const rail = useRef(null);
  // Three copies of the cards: start on the middle one, and after a move ends step back by one whole copy, unseen.
  useEffect(() => {
    const el = rail.current, one = () => el.scrollWidth / 3;
    const wrap = () => { if (el.scrollLeft >= one() * 2) el.scrollLeft -= one(); else if (el.scrollLeft < one() * .5) el.scrollLeft += one(); };
    el.scrollLeft = one();
    el.addEventListener('scrollend', wrap);
    const still = paused || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = still ? 0 : setInterval(() => { if (!el.matches(':hover,:focus-within')) el.scrollBy({ left: one() / WHY.length, behavior: 'smooth' }); }, 3200);
    return () => { clearInterval(t); el.removeEventListener('scrollend', wrap); };
  }, [paused]);
  return (
    <>
      <section className="wrap proc" id="production" data-nav="production">
        <p className="label">Production / Visual study</p>
        <h2 className="en">Inside the process.</h2>
        <p className="lead">6 ขั้นตอนการทำงาน ตั้งแต่รับบรีฟ ออกแบบ พิมพ์ เย็บเสื้อ ไปจนถึงส่งมอบสินค้า</p>
        <ol className="steps">
          {STEPS.map((s, k) => <li key={s.t} className="card"><Scene n={s.art} /><div><small>{pad(k + 1)} / Process</small><h3>{s.t}</h3><p>{s.d}</p></div></li>)}
        </ol>
      </section>
      <section className="why">
        <div className="wrap"><p className="label dot">Why KOSHOP FACTORY?</p><h2 className="th">ทำไมคุณถึงต้อง<em>เลือกเรา</em></h2><p className="lead">จากไอเดียบนหน้าจอ สู่เสื้อที่สะท้อนตัวตนของคุณ เราให้ความสำคัญกับรายละเอียดในแต่ละขั้นตอน ตั้งแต่การออกแบบจนถึงการส่งมอบ</p></div>
        <div className="rail" ref={rail} tabIndex={0} role="region" aria-label="เหตุผลที่เลือก KOSHOP เลื่อนซ้ายขวาได้">
          {[0, 1, 2].flatMap(c => WHY.map((w, k) => (
            <article key={w.en + c} className="card" aria-hidden={c !== 1}>
              <div className="why-pic"><img src={img(`why-${k + 1}`)} alt="" loading="lazy" />{w.chip && <><span><Icon n="shield" s={1.2} />{w.chip}</span><b>KOSHOP<small>Factory</small></b></>}</div>
              <small>{pad(k + 1)} / {w.en}</small><h3>{w.t}</h3><p>{w.d}</p><footer>{w.f}</footer>
            </article>
          )))}
        </div>
      </section>
    </>
  );
}

import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { ART, ART_TOTAL, CATEGORIES, img, pad } from '../data.js';

export default function Portfolio({ open, paused }) {
  const [i, setI] = useState(4);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((i + 1) % ART.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused]);
  const archive = k => open('Artwork Collection', ART, k, { en: 'KOSHOP / Design archive', art: true, total: ART_TOTAL });
  return (
    <section id="portfolio" data-nav="portfolio">
      <div className="wrap sec-top">
        <p className="label">01 / Portfolio</p>
        <h2 className="en big">Our <br />Portfolio.</h2>
        <p className="lead">เลือกชมผลงานของ KOSHOP FACTORY ตามหมวดหมู่</p>
        <span className="chip">01 — 08 / Collections</span>
      </div>
      <div className="wrap card art">
        <div className="art-copy">
          <div className="card-top"><p className="label">KOSHOP / Graphic design</p><span className="chip">{ART_TOTAL} Artworks</span></div>
          <h2 className="en">ARTWORK<i>.</i></h2>
          <p className="sub">รวมงานวาดและออกแบบกราฟิกลายเสื้อ</p>
        </div>
        <button className="art-main" onClick={() => archive(i)} aria-label={`ขยายภาพ ${ART[i].alt}`}>
          <img key={i} src={img(ART[i].img)} alt={ART[i].alt} /><span className="round"><Icon n="expand" s={1.5} /></span>
          <span className="art-cap"><b className="dot">Featured artwork</b><b>{pad(i + 1)} / {ART_TOTAL}</b></span>
        </button>
        <div className="thumbs">
          {[1, 2, 3, 4].map(d => { const k = (i + d) % ART.length; return <button key={k} aria-label={`ดู${ART[k].alt}`} onClick={() => setI(k)}><img src={img(ART[k].img)} alt="" /></button>; })}
        </div>
        <div className="art-end">
          <p className="by">Design by KOSHOP</p>
          <p className="sub">รายละเอียดทุกเส้น สี และเอกลักษณ์ของแต่ละลาย</p>
          <button className="btn solid full" onClick={() => archive()}>ชม Artwork ทั้งหมด <Icon n="arrow" s={1.5} /></button>
        </div>
      </div>

      <div className="wrap">
        <div className="card-top cats-top"><div><p className="label">Explore / Categories</p><h2 className="th">หมวดหมู่ผลงาน</h2></div><span className="chip">08 Collections</span></div>
        <div className="cats">
          {CATEGORIES.map((c, k) => (
            <button key={c.en} className="cat" onClick={() => open(c.t, c.pics, undefined, { en: c.en, note: c.note || c.t, total: c.n, unit: c.unit })}>
              <span className="cat-pic"><b>{pad(k + 1)}</b><img src={img(`cat-${k + 1}`)} alt="" loading="lazy" /><small>Collection / {pad(k + 1)}</small></span>
              <span className="cat-t"><small>{c.en}</small><b>{c.t}</b><small>{pad(c.n)} {c.unit || 'Works'}</small><i><Icon n="arrow" s={1.2} /></i></span>
              <span className="cat-p">
                <span><small className="dot">{c.unit ? 'Machine' : 'Work'} preview</small><small>{c.previews} {c.unit ? 'Videos' : 'Previews'}</small></span>
                <span className="film"><span>{Array.from({ length: 12 }, (_, j) => <img key={j} src={img(c.strip[j % c.strip.length].img)} alt="" loading="lazy" />)}</span></span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

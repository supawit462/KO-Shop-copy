import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { ART_TOTAL, img, pad } from '../data.js';

export default function Portfolio({ cats, open, paused }) {
  const [at, setI] = useState(4);
  const art = cats[0].pics;
  const i = art.length ? at % art.length : 0;
  const artTotal = Math.max(ART_TOTAL, art.length);
  useEffect(() => {
    if (paused || !art.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((i + 1) % art.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused, art.length]);
  const archive = k => open('Artwork Collection', art, k, { en: 'KOSHOP / Design archive', art: true, total: artTotal });
  return (
    <section id="portfolio" data-nav="portfolio">
      <div className="wrap sec-top">
        <p className="label">01 / Portfolio</p>
        <h2 className="en big">Our <br />Portfolio.</h2>
        <p className="lead">เลือกชมผลงานของ KOSHOP FACTORY ตามหมวดหมู่</p>
        <span className="chip">01 — 08 / Collections</span>
      </div>
      {art.length > 0 && <div className="wrap card art">
        <div className="art-copy">
          <div className="card-top"><p className="label">KOSHOP / Graphic design</p><span className="chip">{artTotal} Artworks</span></div>
          <h2 className="en">ARTWORK<i>.</i></h2>
          <p className="sub">รวมงานวาดและออกแบบกราฟิกลายเสื้อ</p>
        </div>
        <button className="art-main" onClick={() => archive(i)} aria-label={`ขยายภาพ ${art[i].alt}`}>
          <img key={i} src={img(art[i].img)} alt={art[i].alt} /><span className="round"><Icon n="expand" s={1.5} /></span>
          <span className="art-cap"><b className="dot">Featured artwork</b><b>{pad(i + 1)} / {artTotal}</b></span>
        </button>
        <div className="thumbs">
          {[1, 2, 3, 4].map(d => { const k = (i + d) % art.length; return <button key={d} aria-label={`ดู${art[k].alt}`} onClick={() => setI(k)}><img src={img(art[k].img)} alt="" /></button>; })}
        </div>
        <div className="art-end">
          <p className="by">Design by KOSHOP</p>
          <p className="sub">รายละเอียดทุกเส้น สี และเอกลักษณ์ของแต่ละลาย</p>
          <button className="btn solid full" onClick={() => archive()}>ชม Artwork ทั้งหมด <Icon n="arrow" s={1.5} /></button>
        </div>
      </div>}

      <div className="wrap">
        <div className="card-top cats-top"><div><p className="label">Explore / Categories</p><h2 className="th">หมวดหมู่ผลงาน</h2></div><span className="chip">08 Collections</span></div>
        <div className="cats">
          {cats.map((c, k) => (
            <button key={c.en} className="cat" onClick={() => open(c.t, c.pics, undefined, { en: c.en, note: c.note || c.t, total: c.n, unit: c.unit })}>
              <span className="cat-pic"><b>{pad(k + 1)}</b><img src={img(`cat-${k + 1}`)} alt="" loading="lazy" /><small>Collection / {pad(k + 1)}</small></span>
              <span className="cat-t"><small>{c.en}</small><b>{c.t}</b><small>{pad(c.n)} {c.unit || 'Works'}</small><i><Icon n="arrow" s={1.2} /></i></span>
              <span className="cat-p">
                <span><small className="dot">{c.unit ? 'Machine' : 'Work'} preview</small><small>{c.previews} {c.unit ? 'Videos' : 'Previews'}</small></span>
                <span className="film"><span>{Array.from({ length: c.strip.length && 12 }, (_, j) => <img key={j} src={img(c.strip[j % c.strip.length].img)} alt="" loading="lazy" />)}</span></span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

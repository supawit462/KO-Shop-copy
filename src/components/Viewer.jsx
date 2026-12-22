import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import { img, pad } from '../data.js';

// view = { title, list, i, en, note, art, total, unit }. i undefined shows the grid, a number shows one picture.
// Native <dialog>: Esc, focus trap and focus return come with it.
export default function Viewer({ view, setView }) {
  const ref = useRef(null);
  useEffect(() => {
    if (view && !ref.current.open) ref.current.showModal();
    document.documentElement.style.overflow = view ? 'hidden' : '';
  }, [view]);

  const { title, list = [], i, en, note, art, total = list.length, unit = 'Works' } = view || {};
  const one = i !== undefined && list[i];
  const step = d => setView({ ...view, i: (i + d + list.length) % list.length });
  const keys = e => {
    if (!one || list.length < 2) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  return (
    <dialog ref={ref} aria-label={title} onClose={() => setView(null)} onKeyDown={keys} onClick={e => e.target === ref.current && ref.current.close()}>
      {view && <div className={`view ${art ? 'art-view' : ''}`}>
        <div className="view-top">
          <p className="label">{en}</p><h2>{title}</h2>
          <button className="round" onClick={() => ref.current.close()} aria-label="ปิดหน้าต่าง"><Icon n="close" s={1.6} /></button>
          {note && <p className="view-note"><span>{note}</span><span className="chip">{pad(total)} {unit}</span></p>}
        </div>
        <div className="view-body" key={one ? 'one' : 'grid'}>
          {one ? <>
            {list.length > 1 && <button className="btn" onClick={() => setView({ ...view, i: undefined })}><Icon n="back" s={1.4} /> กลับแกลเลอรี</button>}
            <img className="view-one" src={img(one.img)} alt={one.alt} />
            {list.length > 1 && <div className="view-nav">
              <button className="round" onClick={() => step(-1)} aria-label="ภาพก่อนหน้า"><Icon n="left" /></button>
              <span aria-live="polite">{pad(one.no || i + 1)} / {pad(total)}</span>
              <button className="round" onClick={() => step(1)} aria-label="ภาพถัดไป"><Icon n="right" /></button>
            </div>}
          </> : <>
            <div className="view-grid">{list.map((p, k) => <button key={p.img} onClick={() => setView({ ...view, i: k })}><img src={img(p.img)} alt={p.alt} loading="lazy" /><b>{art ? 'ART' : 'WORK'} / {pad(k + 1, art ? 2 : 3)}</b></button>)}</div>
            <p className="view-end">แสดง {list.length} จาก {total} ผลงาน</p>
          </>}
        </div>
        <div className="view-foot"><span className="label">{art ? `Design by KOSHOP / ${total} Artworks` : 'KOSHOP / Portfolio'}</span><button className="btn" onClick={() => ref.current.close()}>ปิดหน้าต่าง</button></div>
      </div>}
    </dialog>
  );
}

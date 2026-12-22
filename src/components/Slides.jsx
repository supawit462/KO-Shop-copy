import { useState } from 'react';
import Icon from './Icon.jsx';
import { img, pad } from '../data.js';

// The progress bar IS the timer: when its 5 s animation ends the next slide comes. Pausing it pauses the show.
export function useSlides(n) {
  const [i, setI] = useState(0);
  const [stop, setStop] = useState(false);
  return { i, stop, setStop, go: d => setI(k => (k + d + n) % n) };
}
export const Controls = ({ s, open, left }) => (
  <div className={`ctl ${s.stop ? 'stop' : ''}`}>
    <span className="bar"><i key={s.i} onAnimationEnd={() => s.go(1)} /></span>{left}
    <button className="round" onClick={() => s.go(-1)} aria-label="ภาพก่อนหน้า"><Icon n="left" /></button>
    <button className="round" onClick={() => s.setStop(!s.stop)} aria-label={s.stop ? 'เล่นสไลด์' : 'หยุดสไลด์'}><Icon n={s.stop ? 'play' : 'pause'} s={1.2} /></button>
    <button className="round" onClick={() => s.go(1)} aria-label="ภาพถัดไป"><Icon n="right" /></button>
    <button className="round end" onClick={open} aria-label="ขยายภาพ"><Icon n="expand" s={1.5} /></button>
  </div>
);

export default function Showcase({ list, total, open }) {
  const s = useSlides(list.length);
  const n = list.length;
  return (
    <section className="wide card show" id="show">
      <div className="card-top"><div><p className="label">KOSHOP / Portfolio</p><h2>ผลงานของเรา</h2></div><p className="count" aria-live="off"><b>{pad(list[s.i].no)}</b> / {total}</p></div>
      <div className="stage">
        {list.map((p, k) => {
          const d = (k - s.i + n) % n;
          return <button key={p.img} className={`slide ${['now', 'next'][d] || 'prev'}`} tabIndex={d ? -1 : 0} aria-hidden={!!d} onClick={() => (d ? s.go(d === 1 ? 1 : -1) : open('เสื้อคัตตอน / DFT', list, k))}><img src={img(p.img)} alt={p.alt} /></button>;
        })}
      </div>
      <Controls s={s} open={() => open('เสื้อคัตตอน / DFT', list, s.i)} />
    </section>
  );
}

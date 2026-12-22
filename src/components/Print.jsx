import { useEffect, useState } from 'react';
import { img } from '../data.js';

const TEE = 'M54 0C48 2 42 3 36 5C18 10 8 28 0 47L30 62L34 50C34 80 32 110 32 132Q32 136 37 136H111Q116 136 116 132C116 110 114 80 114 50L118 62L148 47C140 28 130 10 112 5C106 3 100 2 94 0C90 28 58 28 54 0Z';
const Tee = ({ print }) => (
  <svg viewBox="-1 -1 150 138" className="tee">
    <path d={TEE} /><path className="seam" d="M51 2C56 33 92 33 97 2M36 6C30 22 34 36 34 50M112 6C118 22 114 36 114 50M34 129H114" />
    {print && <image href={img(print)} x="40" y="33" width="68" height="95" />}
  </svg>
);
const Row = ({ printed }) => (
  <div className={`row ${printed ? 'printed' : ''}`}><div>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => <Tee key={k} print={printed && (k % 2 ? 'print-bjt' : 'print-yindee')} />)}
  </div></div>
);

// [chip text, how long it stays]
const STAGES = [['Print complete', 1500], ['Folding', 1700], ['Folding', 1400], ['Packing', 1500], ['Sealing', 1300], ['Ready to ship', 2000]];

export default function Print({ paused }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setN((n + 1) % STAGES.length), STAGES[n][1]);
    return () => clearTimeout(t);
  }, [n, paused]);
  return (
    <section className="wrap card print">
      <div>
        <p className="label dot">The art of print</p>
        <h2 className="en">Ink. Fabric. Identity.</h2>
        <p className="sub">ทุกลายเริ่มต้นจากไอเดีย สู่เสื้อพร้อมจัดส่ง</p>
        <div className="press" role="img" aria-label="ภาพเคลื่อนไหว เสื้อเปล่าผ่านเครื่องพิมพ์แล้วได้ลายเสื้อ">
          <div className="belt"><Row /><Row printed /></div>
          <div className="scan"><b className="dot">Print</b><i /></div>
        </div>
        <p className="ends"><span>Blank</span><span>Printed</span></p>
      </div>
      <div>
        <div className="card-top"><div><p className="label dot">Final process</p><h2 className="en">Fold. Pack. Ready.</h2></div><span className="chip dot">{STAGES[n][0]}</span></div>
        <div className="pack" role="img" aria-label="ภาพเคลื่อนไหว พับเสื้อแล้วบรรจุลงกล่อง KOSHOP">
          <svg viewBox="0 0 405 208" className={`s${n}`}>
            <ellipse className="shade" cx="101" cy="160" rx="46" ry="6" />
            <path className="hint" d="M155 105H200M195 100L201 105L195 110" />
            <path className="box" d="M261 76L361 97V127L261 106Z" /><path className="box" d="M216 122L261 76L361 97L320 150Z" />
            <g className="lid"><path className="box" d="M236 19L338 47L361 97L261 76Z" /><image href="images/logo-round.png" x="-25" y="-25" width="50" height="50" transform="matrix(.98 .24 .16 .52 300 60)" /></g>
            <g className="fly"><g className="fold">
              <g className="sleeves"><path d={TEE} /></g>
              <path d="M36 5C42 3 48 2 54 0C58 28 90 28 94 0C100 2 106 3 112 5C114 40 116 90 116 132Q116 136 111 136H37Q32 136 32 132C32 90 34 40 36 5Z" />
              <image href={img('print-fold')} x="42" y="25" width="68" height="100" />
            </g></g>
            <path className="box front" d="M216 122L320 150V175L216 150Z" /><path className="box front" d="M320 150L361 97V127L320 175Z" />
            <image href="images/logo-round.png" x="-8" y="-8" width="16" height="16" transform="matrix(.97 .25 0 1 267 149)" />
          </svg>
          <p><span>Folding</span><span>KOSHOP Pack</span></p>
        </div>
      </div>
    </section>
  );
}

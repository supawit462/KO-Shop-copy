import { useState } from 'react';
import Icon from './Icon.jsx';
import { img } from '../data.js';

export default function Hero({ paused, setPaused }) {
  const [rings, setRings] = useState([]);
  const ripple = e => {
    const r = e.currentTarget.getBoundingClientRect();
    setRings(a => [...a.slice(-4), { id: e.timeStamp, left: e.clientX - r.left, top: e.clientY - r.top }]);
  };
  return (
    <section data-nav="top">
      <div className="wrap hero-top"><span className="dot">KOSHOP FACTORY</span><span>Custom T-Shirt / Portfolio</span></div>
      <div className="wrap hero-card">
        <div className="hero-bg"><img src={img('hero-bg')} alt="" /><b>ออกแบบ</b><b>ก โทร</b><b><Icon n="phone" s={2} /> 09</b></div>
        <div className="hero-copy">
          <p className="hero-kind">เสื้อสั่งผลิต / Custom T-Shirt</p>
          <h1>KOSHOP <span>FACTORY.</span></h1>
          <p className="hero-lead">จากไอเดียของคุณ สู่เสื้อที่เป็นตัวตนของคุณ<br />รู้จัก KOSHOP FACTORY และเลือกชมผลงานของเรา</p>
          <div className="btns">
            <a className="btn solid" href="#portfolio">ชมผลงาน <Icon n="arrow" s={1.5} /></a>
            <a className="btn" href="#contact">ติดต่อเรา <Icon n="arrow" s={1.5} /></a>
          </div>
          <p className="hero-tag">Design / Creative process</p>
        </div>
        <div className="disc-box">
          <span className="glass a">KOSHOP / Liquid ink</span>
          <div className="disc" onPointerDown={ripple}>
            <img src="images/logo-round.png" alt="โลโก้ KOSHOP FACTORY" width="708" height="708" />
            {rings.map(({ id, ...pos }) => <i key={id} style={pos} />)}
          </div>
          <span className="glass b dot">Touch / Water ripple</span>
        </div>
      </div>
      <div className="wrap hero-foot">
        <span>01 — 05 / Company portfolio</span>
        <button className="fx" aria-pressed={paused} onClick={() => setPaused(!paused)}><Icon n={paused ? 'play' : 'pause'} s={1} /> {paused ? 'เล่นเอฟเฟกต์' : 'หยุดเอฟเฟกต์'}</button>
        <a href="#show">Explore <Icon n="down" s={1.3} /></a>
      </div>
      <div className="wrap strip" aria-hidden="true"><div>{[0, 1, 2, 3, 4, 5, 6, 7].map(k => <span key={k}>{k % 2 ? 'KOSHOP FACTORY' : 'Ink / Fabric / Identity'}</span>)}</div></div>
    </section>
  );
}

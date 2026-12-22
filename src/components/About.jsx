import { useState } from 'react';
import Icon from './Icon.jsx';
import { COTTON, COTTON_FABRIC, FABRICS, LINE_URL, img, pad, sport } from '../data.js';

const Top = ({ t, n, d }) => <div className="card-top list-top"><div><h3>{t}</h3>{d && <p className="sub">{d}</p>}</div><span className="label">{n}</span></div>;
const Pic = ({ p, no, onClick }) => <button className="pic" onClick={onClick} aria-label={`ขยายภาพ ${p.alt}`}><img src={img(p.img)} alt="" loading="lazy" />{no && <b>{no}</b>}<i><Icon n="zoom" s={1.3} /></i>{p.second && <em>2 Photos</em>}</button>;

export default function About({ open }) {
  const [tab, setTab] = useState('sport');
  const [sleeve, setSleeve] = useState('short');
  const styles = sport(sleeve);
  const show = (title, list, en) => k => open(title, list, k, { en });
  const cards = (list, title, cloth) => (
    <div className={`fabrics ${cloth || ''}`}>
      {list.map((p, k) => (
        <div className="fabric" key={p.img}>
          <Pic p={p} no={pad(k + 1)} onClick={() => (p.second ? show(p.alt, [p, p.second], p.en)(0) : show(title, list.map(({ second, ...r }) => r), 'KOSHOP / Material')(k))} />
          <small>{p.en}</small><b>{p.alt}</b>{p.d && <p>{p.d}</p>}{cloth && <p className="foot-l">KOSHOP / ภาพตัวอย่างเนื้อผ้า{p.second && ' · 2 ภาพ'}</p>}
        </div>
      ))}
    </div>
  );
  return (
    <section id="about" data-nav="about">
      <div className="wrap about">
        <div><p className="label">02 / About us</p><h2 className="en huge">ABOUT <br />KOSHOP.</h2></div>
        <div className="ruled"><h3>KOSHOP FACTORY</h3><p>พื้นที่นำเสนอผลงานเสื้อสั่งผลิตและงานออกแบบของแบรนด์ ให้คุณได้รู้จักสไตล์และเลือกชมผลงานก่อนติดต่อสอบถามรายละเอียด</p></div>
      </div>
      <div className="wrap card guide">
        <div className="card-top"><p className="label">Material / Style guide</p><span className="chip">02 Collections</span></div>
        <h2 className="th">เลือกแบบเสื้อ <br />และเนื้อผ้า.</h2>
        <p className="lead">เลือกประเภทเสื้อ และดูภาพถ่ายอ้างอิงของพื้นผิวก่อนสั่งผลิต</p>
        <div className="pick" role="group" aria-label="ประเภทเสื้อ">
          <button aria-pressed={tab === 'cotton'} onClick={() => setTab('cotton')}><small>01 / Cotton</small><b>เสื้อคอตตอน</b><span>3 แบบ</span></button>
          <button aria-pressed={tab === 'sport'} onClick={() => setTab('sport')}><small>02 / Sportswear</small><b>เสื้อกีฬา</b><span>17 แบบ · 8 เนื้อผ้า</span></button>
        </div>
        {tab === 'sport' ? <>
          <Top t="รูปแบบเสื้อกีฬา" n="17 Styles" d="ภาพตัวอย่างทรงเสื้อและคอเสื้อ KOSHOP · แตะเพื่อขยาย" />
          <div className="sleeves-pick" role="group" aria-label="ความยาวแขน">
            {[['short', 'แขนสั้น'], ['long', 'แขนยาว']].map(([id, t]) => <button key={id} aria-pressed={sleeve === id} onClick={() => setSleeve(id)}>{t}</button>)}
          </div>
          <div className="tiles">{styles.map((p, k) => <div className="tile" key={p.no}><Pic p={p} no={p.no} onClick={() => show('รูปแบบเสื้อกีฬา', styles, 'KOSHOP / Sportswear')(k)} /><b>{p.alt}</b><small>{p.d}</small></div>)}</div>
          <Top t="ชนิดพื้นผ้ากีฬา" n="08 Fabrics" d="ภาพตัวอย่างพื้นผิวเนื้อผ้ากีฬา" />
          {cards(FABRICS, 'ชนิดพื้นผ้ากีฬา', 'cloth')}
        </> : <>
          <Top t="เสื้อคอตตอน" n="03 Options" />
          <div className="fabrics">{COTTON.map((p, k) => <div className="fabric" key={p.img}><Pic p={p} no={pad(k + 1)} onClick={() => show('เสื้อคอตตอน', COTTON, 'KOSHOP / Cotton')(k)} /><small>{p.en}</small><b>{p.alt}</b><p>{p.d}</p></div>)}</div>
          <Top t="เนื้อผ้าคอตตอน" n="03 Photos" d="ภาพตัวอย่างเนื้อผ้าสีดำ · แตะเพื่อขยาย" />
          {cards(COTTON_FABRIC, 'เนื้อผ้าคอตตอน')}
        </>}
        <a className="btn ask" href={LINE_URL} target="_blank" rel="noreferrer">สอบถามรายละเอียดเนื้อผ้า <Icon n="arrow" s={1.5} /></a>
      </div>
    </section>
  );
}

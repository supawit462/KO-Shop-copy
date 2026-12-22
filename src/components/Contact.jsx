import { useState } from 'react';
import Icon, { Person } from './Icon.jsx';
import { Controls, useSlides } from './Slides.jsx';
import { CONTACT, DIR_URL, FB_URL, LINE_URL, MAPS, MAP_URL, REVIEWS, STREET_URL, TEL, img } from '../data.js';

const out = { target: '_blank', rel: 'noreferrer' };
const Row = ({ href, icon, t, v }) => (
  <a className="row-link" href={href} {...(href.startsWith('http') && out)}><span className="ic"><Icon n={icon} s={2} /></span><span><small>{t}</small><b>{v}</b></span><Icon n="arrow" s={1.3} /></a>
);

export default function Contact({ open }) {
  const [map, setMap] = useState('map');
  const s = useSlides(REVIEWS.length);
  const review = () => open('รีวิวจากลูกค้า', REVIEWS, s.i, { en: 'KOSHOP / Customer reviews' });
  return (
    <>
      <section className="wide card reviews">
        <div className="card-top"><div><p className="label">KOSHOP / Customer reviews</p><h2>รีวิวจากลูกค้า</h2></div><img className="mark" src="images/logo-script.png" alt="" width="366" height="126" loading="lazy" /></div>
        <button className="collage" onClick={review} aria-label="ขยายภาพรีวิว"><span style={{ transform: `translateX(-${s.i * 100}%)` }}>{REVIEWS.map(p => <img key={p.img} src={img(p.img)} alt={p.alt} loading="lazy" />)}</span></button>
        <Controls s={s} open={review} left={<small>28 Photos</small>} />
      </section>

      <section className="wrap card contact" id="contact" data-nav="contact">
        <div className="contact-a">
          <span className="chip dot">Contact / Let’s connect</span>
          <h2 className="th">ช่องทาง<span>ติดต่อเรา</span></h2>
          <p className="lead">สนใจสั่งผลิตเสื้อ หรือสอบถามรายละเอียด ติดต่อ KOSHOP FACTORY ได้ผ่านช่องทางด้านล่าง</p>
          <div className="links">
            <Row href={FB_URL} icon="facebook" t="Facebook" v={CONTACT.facebook} />
            <Row href={LINE_URL} icon="line" t="LINE" v={CONTACT.line} />
            <Row href={TEL} icon="phone" t="Phone / โทรศัพท์" v={CONTACT.phone} />
            <Row href={LINE_URL} icon="qr" t="LINE QR Code" v="สแกนเพื่อเพิ่มเพื่อน" />
          </div>
        </div>
        <div className="card place">
          <div className="place-top"><span className="ic"><Icon n="pin" s={2.2} /></span><div><p className="label">Location / Visit our factory</p><h3>แผนที่ตั้งโรงงาน</h3><b>KOSHOP FACTORY</b><address>{CONTACT.address}</address></div></div>
          <div className="tabs" role="group" aria-label="ชนิดแผนที่">
            {Object.entries(MAPS).map(([id, [t]]) => <button key={id} aria-pressed={map === id} onClick={() => setMap(id)}>{id === 'street' && <Person />}{t}</button>)}
          </div>
          <p className="ll">12.8911782° N · 100.8976665° E</p>
          <iframe key={map} title={`${MAPS[map][0]} ที่ตั้ง KOSHOP FACTORY`} src={MAPS[map][1]} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          <a className="btn ice full" href={DIR_URL} {...out}><Icon n="nav" s={1.4} /> ขอเส้นทาง</a>
          <div className="pair"><a className="btn" href={MAP_URL} {...out}><Icon n="pin" s={1.4} /> Google Maps <Icon n="arrow" s={1.2} /></a><a className="btn" href={STREET_URL} {...out}><Person /> Street View <small>360°</small></a></div>
          <p className="note">ลากแผนที่และซูมเข้า–ออกได้ · เลือก Street View เพื่อหมุนดูถนน 360° และกดลูกศรเพื่อเดินสำรวจ</p>
        </div>
        <div className="contact-end"><span className="label">KOSHOP FACTORY / Custom T-Shirt</span><a className="btn" href="#top">กลับขึ้นด้านบน <Icon n="up" s={1.3} /></a></div>
      </section>

      <footer className="wrap foot">
        <p className="label">KOSHOP FACTORY / Custom T-Shirt</p>
        <p className="foot-t">From design <br />to identity.</p>
        <nav aria-label="เมนูท้ายหน้า">{[['portfolio', 'ผลงาน'], ['production', 'การผลิต'], ['contact', 'ติดต่อเรา'], ['top', 'กลับขึ้นด้านบน']].map(([id, t]) => <a key={id} href={`#${id}`}>{t}<Icon n={id === 'top' ? 'up' : 'arrow'} s={1.2} /></a>)}</nav>
        <p className="foot-n">KOSHOP<span>FACTORY.</span></p>
        <div className="foot-b"><img src="images/logo-script.png" alt="" width="366" height="126" loading="lazy" /><small>© KOSHOP FACTORY / Portfolio</small><small>Thailand</small></div>
      </footer>
    </>
  );
}

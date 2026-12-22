// All content was read from a screen recording of the KOSHOP FACTORY site (Dec 2026). Edit here only.
import { photoSrc } from './supabase.js';

export const CONTACT = {
  phone: '096-928-9795',
  line: '0969289795',
  facebook: 'Koshop Factory Custom T Shirt',
  address: '151/8-9 อำเภอบางละมุง จังหวัดชลบุรี 20150',
};
export const TEL = `tel:${CONTACT.line}`;
export const LINE_URL = `https://line.me/ti/p/~${CONTACT.line}`;
// The recording shows the page name but not its URL: replace with the real page link.
export const FB_URL = `https://www.facebook.com/search/top?q=${encodeURIComponent(CONTACT.facebook)}`;

const LL = '12.8911782,100.8976665';
// The "2z" part is the coordinate as text in base64: it is what makes the keyless embed draw its red pin.
const PIN = btoa(String.fromCharCode(...new TextEncoder().encode(`12°53'28.2"N 100°53'51.6"E`))).replace(/=+$/, '');
const place = sat => `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d950!2d100.8976665!3d12.8911782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${PIN}!5e${sat}!3m2!1sth!2sth`;
export const MAPS = {
  map: ['แผนที่', place(0)],
  sat: ['ดาวเทียม', place(1)],
  street: ['Street View', `https://www.google.com/maps?layer=c&cbll=${LL}&cbp=11,0,0,0,0&hl=th&output=svembed`],
};
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${LL}`;
export const DIR_URL = `https://www.google.com/maps/dir/?api=1&destination=${LL}`;
export const STREET_URL = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${LL}`;

export const img = n => (n.startsWith('http') ? n : `images/${n}.webp`);
export const pad = (n, l = 2) => String(n).padStart(l, '0');
export const NAV = [['top', 'Home'], ['portfolio', 'Portfolio'], ['about', 'About'], ['production', 'Production'], ['contact', 'Contact']];

const pic = (id, alt) => ({ img: id, alt });
export const ART = ['ลายซามูไร โชคอำไพ', 'ลายลูกอ๊อด', 'ลายช่างอุ้มระยอง', 'ลายหัวโค้ง Watwang 2026', 'ลาย Qamel Kungen', 'ลายนักบิด', 'ลายเอลที สยามสตล', 'ลายรถกระบะ', 'ลาย Friend Zone', 'ลาย NKM', 'ลายสกู๊ตเตอร์', 'ลาย JU Racing', 'ลาย Roadzingcu', 'ลายรถบรรทุก โชคชัยเจริญ', 'ลายช่างยางรถ', 'ลาย SYK', 'ลาย PAE', 'ลาย Lucky', 'ลายหุ่นยนต์', 'ลาย JPY Shop']
  .map((t, i) => pic(`art-${pad(i + 1)}`, t));
// no = the slide number on the original (93 slides); only these three were shown in the recording.
export const SHOW = [
  { ...pic('dft-sam', 'เสื้อยืดสกรีน DFT ลาย Sam กระทิงไฟ'), no: 2 }, { ...pic('dft-vespa', 'เสื้อยืดสกรีน DFT ลาย Vespa หมีใส่หมวกกันน็อก'), no: 3 },
  { ...pic('dft-suphan', 'เสื้อยืดสกรีน DFT ลายสับปะรด'), no: 4 },
];
export const SHOW_TOTAL = 93;
export const ART_TOTAL = 90;
export const REVIEWS = [pic('review-1', 'ภาพรวมทีมและลูกค้าที่ใส่เสื้อจาก KOSHOP'), pic('review-2', 'ทีมลูกค้า KOSHOP พร้อมถ้วยรางวัล')];

const AI = Array.from({ length: 16 }, (_, i) => pic(`ai-${i + 1}`, `งาน Ai แบบที่ ${i + 1}`));
const few = (c, ids, t) => [...ids].map((k, i) => pic(`p-${c}${k}`, `${t} ตัวอย่างที่ ${i + 1}`));
// n and previews = totals on the original site; pics = samples we have. Add files to pics and the gallery grows by itself.
export const CATEGORIES = [
  { t: 'งานวาด', en: 'Illustration', n: 263, previews: 12, strip: few(1, 'abcd', 'งานวาด'), pics: ART },
  { t: 'งานAi', en: 'AI Artwork', n: 16, previews: 12, strip: AI.slice(7, 13), pics: AI, note: 'ผลงานสร้างสรรค์ด้วย AI' },
  { t: 'เสื้อคัตตอน / DFT', en: 'Cotton T-Shirts / DFT', n: 73, previews: 48, strip: few(3, 'ab', 'เสื้อคัตตอน'), pics: [...SHOW, ...few(3, 'ab', 'เสื้อคัตตอน')] },
  { t: 'งานเสื้อกีฬายิงปืน', en: 'Shooting Sportswear', n: 32, previews: 12, strip: few(4, 'ab', 'เสื้อกีฬายิงปืน') },
  { t: 'เสื้อทีม บริษัท', en: 'Team & Corporate', n: 32, previews: 12, strip: few(5, 'ab', 'เสื้อทีม') },
  { t: 'เครื่องจักรที่ใช้ในการผลิต', en: 'Production Machinery', n: 7, unit: 'Machines', previews: 6, strip: few(6, 'abc', 'เครื่องจักร') },
  { t: 'ผลงานหลังสกรีน', en: 'Finished Print', n: 151, previews: 12, strip: few(7, 'ab', 'ผลงานหลังสกรีน') },
  { t: 'เสื้อ Sweater ระบบ DFT', en: 'Sweater / DFT', n: 18, previews: 16, strip: few(8, 'abc', 'เสื้อ Sweater') },
].map(c => ({ pics: c.strip, ...c }));

// Photos from the admin page replace the samples above. The shop's own totals stay until there are more photos than that.
export const withPhotos = rows => (!rows.length ? CATEGORIES : CATEGORIES.map((c, k) => {
  const pics = rows.filter(r => r.cat === k + 1).map(r => pic(photoSrc(r.path), r.title || c.t));
  return { ...c, pics, strip: pics.slice(0, 6), n: Math.max(c.n, pics.length) };
}));

export const COTTON = [
  { ...pic('c-1', 'คอตตอนธรรมดา (100%)'), en: 'Cotton / Regular', d: 'เสื้อยืดคอกลมทรงมาตรฐาน' },
  { ...pic('c-2', 'คอตตอนโอเวอร์ไซส์'), en: 'Cotton / Oversize', d: 'เสื้อยืดทรงหลวม ไหล่ตก' },
  { ...pic('c-3', 'เสื้อฮู้ดสำเร็จรูป'), en: 'Ready-made Hoodie', d: 'เสื้อฮู้ดแขนยาวแบบสวม' },
];
export const COTTON_FABRIC = ['เนื้อผ้าคอตตอน', 'พื้นผิวเนื้อผ้า', 'รายละเอียดเส้นใย'].map((t, i) => ({ ...pic(`cf-${i + 1}`, t), en: `Cotton / Detail ${pad(i + 1)}` }));

// The recording shows short sleeves for 1, 1.1, 2 and 2.2 only; the other short-*.webp files are composites (see README).
export const sport = sleeve => [
  ['1', 'คอกลม'], ['1.1', 'คอกลมไหล่สโลป'], ['2', 'คอวี'], ['2.2', 'คอวีไหล่สโลป'], ['2.3', 'คอวีปก'], ['3', 'คอปกกระดุม'], ['3.3', 'คอปกกระดุมไหล่สโลป'],
  ['4', 'คอปกซิป'], ['4.4', 'คอปกซิปไหล่สโลป'], ['5', 'คอจีนกระดุม'], ['6', 'คอจีนซิป'], ['7', 'คอเต่าซิป'], ['8', 'คอคางหมู'], ['8.8', 'คอปกคางหมู ไหล่สโลป'],
  ['9', 'คอหมวกฮู้ด'], ['9.9', 'คอหมวกฮู้ดไหล่สโลป'], ['10', 'เสื้อฮู้ดพิมพ์ลาย'],
].map(([no, t]) => ({ no, d: no === '10' ? 'ตัวอย่างเสื้อฮู้ดพิมพ์ลาย' : 'แขนสั้น / แขนยาว', ...pic(`${no === '10' ? 'long' : sleeve}-${no}`, t) }));

export const FABRICS = [
  ['f-1', 'Smooth Micro', 'ผ้ามันไมโครเรียบ', 'พื้นผิวเรียบละเอียด'], ['f-2', 'Honeycomb', 'ผ้ารังผึ้ง', 'ลายถักเป็นช่องคล้ายรังผึ้ง'],
  ['f-3', 'Popcorn', 'ผ้าเม็ดข้าวโพด', 'พื้นผิวเป็นเม็ดนูน'], ['f-4', 'Rice Grain', 'ผ้าเม็ดข้าวสาร', 'ลายเม็ดขนาดเล็ก', 'f-4b'],
  ['f-5', 'Golf Texture', 'ผ้าลูกกอล์ฟ', 'พื้นผิวคล้ายรอยบนลูกกอล์ฟ'], ['f-6', 'Droplet Mesh', 'ผ้าหยดน้ำ', 'ภาพตัวอย่างพื้นผิวตามชนิดผ้า'],
  ['fabric-carbon', 'Carbon Pattern', 'ผ้าลายคาร์บอน', 'ภาพตัวอย่างพื้นผิวตามชนิดผ้า'], ['f-8', 'Rib Knit', 'ผ้าบุ้ง', 'ตัวอย่างผ้าร่องถัก'],
].map(([id, en, t, d, second]) => ({ ...pic(id, t), en, d, second: second && pic(second, `${t} ภาพที่ 2`) }));

export const STEPS = [
  { art: 'brief', t: 'รับบรีฟจากลูกค้า', d: 'พูดคุยรายละเอียด รูปแบบเสื้อ เนื้อผ้า และความต้องการของลูกค้า' },
  { art: 'draw', t: 'Artwork', d: 'ออกแบบลายเสื้อและจัดเตรียมไฟล์ให้พร้อมผลิต' },
  { art: 'print', t: 'Print', d: 'พิมพ์ลวดลายและแพทเทิร์นเสื้อตามแบบที่ยืนยัน' },
  { art: 'sew', t: 'เย็บเสื้อ', d: 'เย็บประกอบชิ้นส่วนเสื้อ เก็บตะเข็บและรายละเอียดให้เรียบร้อยตามแบบ' },
  { art: 'pack', t: 'Pack', d: 'ตรวจสอบความเรียบร้อย พับเสื้อและบรรจุสินค้า' },
  { art: 'ship', t: 'จัดส่ง', d: 'ส่งมอบสินค้าไปยังปลายทางตามที่ลูกค้าระบุ' },
];
// Photos 1, 2 and 4 come from the recording with their chip and logo already in the picture. Photo 3 is AI-made, so its chip is drawn in HTML.
export const WHY = [
  { en: 'Flexible Orders', t: 'เริ่มต้นผลิตได้ง่าย', d: 'ไม่ว่าจะเป็นเสื้อทีม เสื้อร้าน งานทดลองขาย หรือสร้างแบรนด์ของตัวเอง สามารถสอบถามจำนวนขั้นต่ำและวางแผนการผลิตให้เหมาะกับงบประมาณและประเภทงานได้', f: 'เริ่มต้นง่าย · วางแผนได้' },
  { en: 'Pre-production', t: 'ตรวจแบบก่อนผลิตจริง', d: 'พูดคุยและยืนยันรายละเอียดของแบบเสื้อ สี ตำแหน่งลาย และเนื้อผ้าก่อนเริ่มผลิต เพื่อให้เข้าใจงานตรงกันและลดความคลาดเคลื่อนระหว่างการผลิต', f: 'เช็กแบบ · ยืนยันรายละเอียด' },
  // Only "03 / Q", "ใส่ใ", "หากพ", "ละเอีย", "และพิ", "ตรวจส" are visible in the recording: the rest of this card is reconstructed.
  { en: 'Quality Check', t: 'ใส่ใจทุกรายละเอียด', d: 'หากพบจุดที่ต้องปรับ ทีมงานจะแจ้งและแก้ไขให้ ทั้งความละเอียดของลายพิมพ์ ตะเข็บ ขนาด และพิจารณาความเรียบร้อยก่อนส่งมอบ', f: 'ตรวจสอบ · เก็บรายละเอียด', chip: 'ตรวจคุณภาพ' },
  { en: 'Pack & Delivery', t: 'แพ็กเรียบร้อย จัดส่งทั่วไทย', d: 'เตรียมและแพ็กสินค้าให้เหมาะกับประเภทงาน เพื่อช่วยลดความเสียหายระหว่างขนส่ง สามารถสอบถามวิธีจัดส่งและกำหนดส่งมอบที่เหมาะกับออเดอร์ของคุณได้', f: 'แพ็กเป็นระบบ · วางแผนการจัดส่ง' },
];

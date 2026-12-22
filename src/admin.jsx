import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import { CATEGORIES, img } from './data.js';
import { SB_KEY, SB_URL, photoSrc } from './supabase.js';
import './admin.css';

const sb = SB_KEY && createClient(SB_URL, SB_KEY);
const files = () => sb.storage.from('photos');
const ok = ({ data, error }) => { if (error) throw error; return data; };

// Phones send 5-12 MB photos: shrink to 1600px. Safari cannot write WebP, so it gets JPEG on white.
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext('2d');
  g.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = type => new Promise(r => c.toBlob(r, type, .84));
  const webp = await blob('image/webp');
  if (webp?.type === 'image/webp') return webp;
  g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  return blob('image/jpeg');
}

function Login() {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault();
    const f = new FormData(e.target);
    setBusy(true); setMsg('');
    const { error } = await sb.auth.signInWithPassword({ email: f.get('email'), password: f.get('password') });
    setBusy(false);
    if (error) setMsg(error.code === 'invalid_credentials' ? 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' : `เข้าสู่ระบบไม่ได้: ${error.message}`);
  };
  return (
    <form className="login" onSubmit={submit}>
      <h1>จัดการรูป KOSHOP</h1>
      <label>อีเมล<input name="email" type="email" autoComplete="username" required /></label>
      <label>รหัสผ่าน<input name="password" type="password" autoComplete="current-password" required /></label>
      <p role="alert" className="err">{msg}</p>
      <button className="main" disabled={busy}>{busy ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ'}</button>
    </form>
  );
}

function Photos() {
  const [rows, setRows] = useState(null);
  const [cat, setCat] = useState(1);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const load = async () => setRows(ok(await sb.from('photos').select('id,cat,title,path,hidden,pos').order('pos').order('id')));
  // Every change reloads the list, so the screen always shows what is really saved.
  const run = async (label, job) => {
    setBusy(label); setErr('');
    try { await job(); } catch (e) { setErr(e.code === 'PGRST116' ? 'รูปนี้ถูกลบไปแล้วโดยแอดมินคนอื่น' : `ทำรายการไม่สำเร็จ: ${e.message}`); }
    try { await load(); } catch (e) { setErr(`โหลดรายการไม่ได้: ${e.message}`); }
    setBusy('');
  };
  useEffect(() => { run('กำลังโหลด…', async () => {}); }, []);
  // Other admins may be editing too: refresh on return to this tab and once a minute.
  useEffect(() => {
    if (busy) return;
    const sync = () => { if (!document.hidden) load().catch(console.error); };
    const t = setInterval(sync, 60000);
    addEventListener('focus', sync);
    return () => { clearInterval(t); removeEventListener('focus', sync); };
  }, [busy]);

  const list = (rows || []).filter(r => r.cat === cat);
  // The random part keeps two admins who add photos at the same moment from getting the same position.
  const top = () => Math.min(1, ...list.map(r => r.pos)) - 1 - Math.random();
  const save = (r, change) => run('กำลังบันทึก…', async () => ok(await sb.from('photos').update(change).eq('id', r.id).select().single()));
  // Moves one photo between two others and writes only that photo's position, so nobody else's edit is overwritten.
  const between = (a, b) => (a && b ? (a.pos + b.pos) / 2 : a ? a.pos + 1 : top());

  const upload = e => {
    const picked = [...e.target.files];
    e.target.value = '';
    let pos = top();
    const failed = [];
    run('กำลังอัปโหลด…', async () => {
      for (const [n, file] of picked.entries()) {
        setBusy(`กำลังอัปโหลด ${n + 1} / ${picked.length}`);
        try {
          const blob = await shrink(file);
          const path = `${cat}/${crypto.randomUUID()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`;
          ok(await files().upload(path, blob, { contentType: blob.type, cacheControl: '31536000' }));
          const { error } = await sb.from('photos').insert({ cat, path, pos: pos-- });
          if (error) { await files().remove([path]); throw error; }
        } catch (x) { console.error(file.name, x); failed.push(file.name); }
      }
      if (failed.length) throw new Error(`อัปโหลดไม่ได้ ${failed.length} รูป (${failed.join(', ')}) ใช้ไฟล์ JPG, PNG หรือ WebP แล้วลองใหม่`);
    });
  };
  const remove = r => confirm(`ลบ "${r.title || 'รูปนี้'}" ถาวร? กู้คืนไม่ได้\nถ้าแค่ไม่อยากให้แสดง ให้กด "ซ่อน" แทน`) && run('กำลังลบ…', async () => {
    ok(await sb.from('photos').delete().eq('id', r.id).select().single());
    if (r.path.includes('/')) ok(await files().remove([r.path]));
  });

  return (
    <>
      <header>
        <h1>จัดการรูป</h1>
        <a href="./" target="_blank" rel="noreferrer">ดูหน้าเว็บ</a>
        <button onClick={() => sb.auth.signOut({ scope: 'local' })}>ออกจากระบบ</button>
      </header>
      <main>
        <div className="bar">
          <label>หมวดหมู่
            <select value={cat} disabled={!!busy} onChange={e => setCat(+e.target.value)}>
              {CATEGORIES.map((c, k) => <option key={c.en} value={k + 1}>{k + 1}. {c.t}{k ? '' : ' + Artwork'} ({(rows || []).filter(r => r.cat === k + 1).length})</option>)}
            </select>
          </label>
          <label className={`main ${busy ? 'off' : ''}`}>+ เพิ่มรูป<input type="file" accept="image/*" multiple disabled={!!busy} onChange={upload} /></label>
        </div>
        <p className="state" role="status">{busy || 'รูปบนสุดแสดงก่อนบนเว็บ'}</p>
        <p className="err" role="alert">{err}</p>
        {rows && !list.length && <p className="none">ยังไม่มีรูปในหมวดนี้ กด "เพิ่มรูป" เพื่อเริ่ม</p>}
        <ul>
          {list.map((r, k) => (
            <li key={r.id} className={r.hidden ? 'hid' : ''}>
              <div className="pic"><img src={img(photoSrc(r.path))} alt={r.title} loading="lazy" />{r.hidden && <b>ซ่อนอยู่</b>}</div>
              <input key={r.title} aria-label={`ชื่อรูปที่ ${k + 1}`} placeholder="ชื่อรูป" maxLength={120} defaultValue={r.title} disabled={!!busy}
                onKeyDown={e => e.key === 'Enter' && e.target.blur()}
                onBlur={e => { const title = e.target.value.trim(); if (title !== r.title) save(r, { title }); }} />
              <div className="acts">
                <button disabled={!!busy || !k} onClick={() => save(r, { pos: top() })}>บนสุด</button>
                <button disabled={!!busy || !k} onClick={() => save(r, { pos: between(list[k - 2], list[k - 1]) })} aria-label="เลื่อนขึ้น">↑</button>
                <button disabled={!!busy || k === list.length - 1} onClick={() => save(r, { pos: between(list[k + 1], list[k + 2]) })} aria-label="เลื่อนลง">↓</button>
                <button disabled={!!busy} onClick={() => save(r, { hidden: !r.hidden })}>{r.hidden ? 'แสดง' : 'ซ่อน'}</button>
                <button disabled={!!busy} className="del" onClick={() => remove(r)}>ลบ</button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

function Admin() {
  const [user, setUser] = useState(undefined);
  const [access, setAccess] = useState(null);
  useEffect(() => sb.auth.onAuthStateChange((_, s) => setUser(s?.user.id ?? null)).data.subscription.unsubscribe, []);
  // Only decides which screen to show: the database rules are what stop everyone else from editing.
  useEffect(() => {
    setAccess(null);
    if (user) sb.from('admins').select('user_id').then(({ data, error }) => setAccess(error ? error.message : data.length ? 'yes' : 'no'));
  }, [user]);
  if (user === null) return <Login />;
  if (!user || !access) return <p className="login">กำลังโหลด…</p>;
  if (access === 'yes') return <Photos />;
  return <div className="login"><h1>เข้าใช้งานไม่ได้</h1><p>{access === 'no' ? 'บัญชีนี้ยังไม่ได้รับสิทธิ์แอดมิน' : access}</p><button className="main" onClick={() => sb.auth.signOut({ scope: 'local' })}>ออกจากระบบ</button></div>;
}

createRoot(document.getElementById('root')).render(sb ? <Admin /> : <p className="login">ยังไม่ได้ใส่ Publishable key ใน src/supabase.js</p>);

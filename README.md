# KOSHOP FACTORY

เว็บหน้าเดียว (React + Vite) ถอดแบบจากคลิปบันทึกหน้าจอมือถือกว้าง 390px

```
npm install
npm run dev      # เปิดดูตอนแก้
npm run build    # ได้โฟลเดอร์ dist พร้อมอัปโหลด
```

- ข้อความ เบอร์ ลิงก์ รายการสินค้า: `src/data.js`
- รูป: `public/images/` เปลี่ยนรูปโดยวางไฟล์ `.webp` ทับชื่อเดิม
- ขนาดและระยะ: `src/styles.css` (1rem = 10px บนมือถือ จึงอ่านเป็นพิกเซลของต้นฉบับได้ตรง ๆ)

## ที่มาของรูป

| ไฟล์ | ที่มา |
|---|---|
| `art-*`, `ai-*`, `dft-*`, `p-*`, `review-*`, `logo-*`, `print-*`, `c-*`, `long-*`, `short-1/1.1/2/2.2`, `why-1/2/4`, `fabric-carbon`, `cf-3` | ตัดจากคลิป (ความละเอียดเท่าที่คลิปมี) |
| `cat-*`, `hero-bg`, `why-3`, `f-*`, `cf-1`, `cf-2` (เนื้อผ้า) | สร้างด้วย AI ให้ใกล้คลิป |
| `short-*` แบบอื่น | ประกอบจากภาพในคลิป ไม่ใช่ภาพสินค้าจริง |

## ต้องยืนยันก่อนเผยแพร่

ลิงก์ Facebook (ตอนนี้เป็นหน้าค้นหา), LINE ID, สิทธิ์ใช้ภาพ และข้อความการ์ด "03 / Quality check" ที่เห็นในคลิปไม่ครบ

## หน้าแอดมิน (`/admin.html`)

เพิ่ม ลบ ซ่อน เปลี่ยนชื่อ และเรียงรูปผลงาน 8 หมวด (หมวด 1 ใช้ร่วมกับ Artwork) เก็บใน Supabase ถ้าเชื่อมต่อไม่ได้ หน้าเว็บจะแสดงรูปใน `src/data.js` แทน

1. Supabase > SQL Editor: วางเนื้อหา `supabase/setup.sql` แล้วกด Run ครั้งเดียว
2. Authentication > Users > Add user: สร้างบัญชีแอดมิน
3. SQL Editor: `insert into public.admins select id from auth.users where email = 'อีเมลแอดมิน';`
4. ใส่ Publishable key ใน `src/supabase.js` (ห้ามใส่ secret / service_role)

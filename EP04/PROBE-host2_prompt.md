# PROBE-host2 — ทดสอบว่ารูปใหม่ผ่านขอราคาบน shot ใหม่ไหม (ไม่ยิงจริง)

A woman sits on a sofa, framed as @Image1.

## CHANGE LOG
- 2026-12-08 สร้าง shot ใหม่ #52 `e1cd3c31` เพื่อทดสอบรูปใหม่ `0d4ffb62` · quote_only อย่างเดียว
- 2026-12-08 ผล: shot ใหม่ + รูปใหม่ `0d4ffb62` (uploaded_image) → quote_request_rejected · shot เดียวกัน prompt เดียวกัน สลับเป็นรูปเก่า `72b74ce5` (generated_image) → ขอราคาผ่าน 35.5 แต้ม · สรุป ไม่ใช่ที่ shot host เก่า
- 2026-12-08 อัปโหลดเฟรม SB04-21 V1 7s+17f → asset c80e6276 → Mix Stage `ff4e37e2` (ตั้ง source_type generated_image) · ขอราคาบน shot #52 → quote_request_rejected · สรุป ป้าย source_type ไม่ใช่สาเหตุ รูปที่อัปโหลดใหม่โดนปัดหมด
- 2026-12-08 12:12–12:13Z ทดสอบตาม user (ส่งทีม Fortal) · check_reference_asset_access: 0d4ffb62 (asset b51c7757) accessible true · 72b74ce5 (asset 8f63a40a) accessible true · quote 9:16 6s: 0d4ffb62 → error source_measurement_required / quote_request_rejected / status 422 / field attachments.image / retryable false · 72b74ce5 → ผ่าน 53.3 (quote 1d3af548) · ไม่ได้ยิง
- 2026-12-08 ~15:05Z หลังแอดมินแจ้งแก้แล้ว: 0d4ffb62 ขอราคา 9:16 6s ผ่าน 53.3 (quote 7e12038d) · รูปค้างทั้ง 5 (ff4e37e2 425ba9fc ccdddeb1 55954ee2 ed387340) รวมกัน ขอราคา 16:9 4s ผ่าน 35.5 (quote e96135fe) · ไม่ได้ยิง

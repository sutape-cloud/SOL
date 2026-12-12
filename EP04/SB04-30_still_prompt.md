# SB04-30 ภาพนิ่ง คัทแรก · 2 shot หน้าหอ แสงส้มชมพู (Seedream 5.5 · Workspace Gen · 16:9)
user: *"คัทแรก 2 Shot กล้องจากหน้าหอพัก อลิซอยู่ซ้ายมองไปขวา นั่งข้างแบบไทย บนมอไซค์ที่จอดเรียบร้อยแล้ว หัวรถไปทางซ้ายเฟรม วินยืนตรงหัวรถมองไปขวา เจนภาพนิ่งมาดู ด้วยฉากแสงส้มชมพู ได้มั้ย?"* → ส่งรูปตัวอย่าง *"แนวๆนี้ แต่อลิซอยู่ขวา นั่งเบาะหลังแบบไทย หัน3/4 ไปหาวิน วินยืนตรงที่อลิซในภาพ"*

image 1 = หอพัก user ส่งใหม่ (`refs/SB04-30_dorm_user.jpg` · ยังไม่อัป · ต่างจาก SB04-29_dorm_new_user)
image 2 = รูปตัวอย่างตำแหน่ง user (`refs/SB04-30_layout_sample_user.jpg` · ยังไม่อัป) — ใช้แค่ตำแหน่งคน/รถ
image 3/4 = หน้าอลิซ `0c0516af` / `37a0520d` · image 5 = ตัวอลิซ `9d6fd955`
image 6 = หน้าวิน `09c1b13b` · image 7 = ตัววิน `583e5fa6`
image 8 = มอไซค์ `1c3a883e` · image 9 = หมวกขาวอลิซ `3dd8a0d4` · image 10 = หมวกดำวิน `c4ca22dc`

## PROMPT
```
A still frame from a live-action Thai drama, 16:9. Late evening in front of Aoy's dorm of image 1, under an orange and pink sunset sky. The light is realistic, like a real photograph taken at dusk: soft, low, warm orange-pink light from the sky, natural shadows, natural colour. The camera stands at the dorm entrance and looks out across the small road, toward the tall green hedge on the far side.
The people and the motorcycle are placed as in image 2: the motorcycle of image 8 parked side-on across the frame, its front wheel toward the left of the frame.
- Win (image 6, image 7): standing at the front of the motorcycle, on the left, where the woman stands in image 2, turned toward Aoy, looking to the right.
- Aoy (image 3, image 4, image 5): on the right, sitting side-saddle on the rear seat of the motorcycle, both legs together on the near side, her body turned three-quarters toward Win, looking at him.
Both of them have taken their helmets off: Aoy's white helmet (image 9) hangs on the handlebar, and Win's black helmet (image 10) sits on the rider's seat.
Image 2 gives only where the two people and the motorcycle are: the place, the light, the faces and the clothes come from image 1 and from each person's own reference.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 5. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```

- ผมเติม: ขาชิดไปด้านใกล้กล้อง · กล้องหันออกไปทางรั้วต้นไม้ฝั่งตรงข้าม (เหมือนรูปตัวอย่าง)
- user "ถอดหมวกแล้วทั้ง2คน แขวนอยู่ที่แฮนด์รถอันนึง(สีขาว) วางที่เบาะคนขับอีกอัน(สีดำ) · ปรับฉากใหม่ ให้แสงสมจริงขึ้น" + ส่งรูปหอใหม่ → image 1 เปลี่ยน · หมวกขาวแขวนแฮนด์ หมวกดำวางเบาะคนขับ · แสงสมจริงแบบภาพถ่ายตอนพลบค่ำ (ผมแปล "สมจริง" เป็น: แสงต่ำนุ่ม เงาธรรมชาติ สีธรรมชาติ)
- อัป: หอ asset d1b12844 (ref/a76fb245) · ตัวอย่าง asset 9e467bd6 (ref/7b696842) · ส่งเรฟเป็น storage path 10 รูป
- ขอราคา: 4.7 แต้ม · byteplus-seedream-5-5 · 2816×1584 · key sb04-30-still-v1-seedream · quote 16b51501 (หมดอายุ 15:05Z) · รอ "ยิง"
- user "ไม่ใช้ hw แล้วนะ กลับไปใช้ SD" → วิดีโอบ็อกต่อไปกลับไปใช้ Seedance 2.5 (ภาพนิ่งนี้ใช้ Seedream ต่อ)

## v2 · user ส่งรูปหอที่มาร์กไว้ `refs/SB04-30_cam_bike_marks_user.jpg` *"เขียนพร้อมป์ให้เจนรูปถ้าตั้งกล้องตรงสีเขียว ยิงเฉียงออกไป แล้วจอดรถไว้ตามสีเหลือง"*
image 1 = หอ `refs/SB04-30_dorm_user.jpg` (d1b12844) · image 2 = รูปมาร์กกล้อง (เขียว) + รถ (เหลือง) (ยังไม่อัป)
image 3/4/5 = อลิซ · image 6/7 = วิน · image 8 = มอไซค์ · image 9 = หมวกขาว · image 10 = หมวกดำ
(ตัดรูปตัวอย่างตำแหน่งเดิมออก เพราะรูปมาร์กกำหนดกล้องกับรถแล้ว)

```
A still frame from a live-action Thai drama, 16:9. Late evening at Aoy's dorm of image 1, under an orange and pink sunset sky. The light is realistic, like a real photograph taken at dusk: soft, low, warm orange-pink light from the sky, natural shadows, natural colour.
Image 2 is image 1 with two marks drawn on it: the green camera mark shows where the camera stands, and the yellow motorcycle mark shows where the motorcycle is parked. The marks are only notes; the picture shows the real place.
The camera stands at the green mark, beside the glass entrance of the dorm, and looks out diagonally across the scene. The motorcycle of image 8 is parked at the yellow mark, at the kerb just past the entrance, side-on to the camera, its front wheel toward the left of the frame.
- Win (image 6, image 7): standing at the front of the motorcycle, turned toward Aoy.
- Aoy (image 3, image 4, image 5): sitting side-saddle on the rear seat of the motorcycle, both legs together on the near side, her body turned three-quarters toward Win, looking at him.
Both of them have taken their helmets off: Aoy's white helmet (image 9) hangs on the handlebar, and Win's black helmet (image 10) sits on the rider's seat.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 5. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- ผมเติม: "ยิงเฉียงออกไป" → looks out diagonally across the scene · รถจอดชิดขอบทาง เลยประตูไปนิด หันข้างให้กล้อง หัวรถไปซ้ายเฟรม (ตามบรีฟเดิม) · ยังใส่วินกับอลิซตามบรีฟคัทแรก

## v3 · user "ยังไม่ต้องใส่คน เอาแค่รถ เอาพร้อมป์มา กูไปเจนเอง" → ตัดคน/หมวก · เรฟ 3 รูป: 1 หอ · 2 รูปมาร์ก · 3 มอไซค์
```
A still frame from a live-action Thai drama, 16:9. Late evening at the dorm of image 1, under an orange and pink sunset sky. The light is realistic, like a real photograph taken at dusk: soft, low, warm orange-pink light from the sky, natural shadows, natural colour.
Image 2 is image 1 with two marks drawn on it: the green camera mark shows where the camera stands, and the yellow motorcycle mark shows where the motorcycle is parked. The marks are only notes; the picture shows the real place.
The camera stands at the green mark, beside the glass entrance of the dorm, and looks out diagonally across the scene. The motorcycle of image 3 is parked alone at the yellow mark, at the kerb just past the entrance, side-on to the camera, its front wheel toward the left of the frame, standing on its kickstand. The motorcycle 100% matches image 3.
```

## v4 · user เจนรถเองได้ภาพ `refs/SB04-30_bike_plate_user.jpg` (1672×941) · *"ใช้ SD เจนภาพ แก้ให้หัวรถหันมาและจอดขนานกับขอบฟุตบาท และอลิซนั่งบนเบาะ หันหน้าไป 3/4ซ้าย วินยืนบนฟุตบาทหันข้างให้กล้อง มองไปขวาที่อลิซนั่งอยู่"*
image 1 = ภาพรถของ user · image 2/3/4 = อลิซ · image 5/6 = วิน · image 7 = มอไซค์ · image 8 = หมวกขาว · image 9 = หมวกดำ
```
A still frame from a live-action Thai drama, 16:9. Exactly the place, the camera position, the framing and the orange-pink dusk light of image 1.
Change the motorcycle (image 7): it is parked parallel to the kerb of the footpath, its front facing toward the camera, standing on its kickstand.
- Aoy (image 2, image 3, image 4): sitting side-saddle on the seat of the motorcycle, both legs together on the footpath side, her face turned three-quarters to the left, toward Win.
- Win (image 5, image 6): standing on the footpath beside the motorcycle, in profile to the camera, looking to the right at Aoy.
Both of them have taken their helmets off: Aoy's white helmet (image 8) hangs on the handlebar, and Win's black helmet (image 9) sits on the seat in front of Aoy.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- ผมเติม: นั่งข้าง ขาไปฝั่งฟุตบาท (ต่อจากบรีฟเดิม "นั่งข้างแบบไทย") · หมวกตามที่ user สั่งรอบก่อน (ขาวแขวนแฮนด์ ดำวางเบาะหน้าอลิซ)

## v5 · user "ตัดหมวกออก เขียนเป็นพร้อมป์เอา" → ตัดเรฟหมวก 2 รูป บรรยายหมวกเป็นคำ (จากรูปเรฟหมวก) · เรฟ 7 รูป: 1 ภาพรถ user · 2/3/4 อลิซ · 5/6 วิน · 7 มอไซค์
```
A still frame from a live-action Thai drama, 16:9. Exactly the place, the camera position, the framing and the orange-pink dusk light of image 1.
Change the motorcycle (image 7): it is parked parallel to the kerb of the footpath, its front facing toward the camera, standing on its kickstand.
- Aoy (image 2, image 3, image 4): sitting side-saddle on the seat of the motorcycle, both legs together on the footpath side, her face turned three-quarters to the left, toward Win.
- Win (image 5, image 6): standing on the footpath beside the motorcycle, in profile to the camera, looking to the right at Aoy.
Both of them have taken their helmets off: Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor sits on the seat in front of Aoy.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```

## v6 · user "รถมีในรูปแล้ว ไม่ต้องส่งซ้ำ" → ตัดเรฟมอไซค์ · เรฟ 6 รูป: 1 ภาพรถ user · 2/3/4 อลิซ · 5/6 วิน
```
A still frame from a live-action Thai drama, 16:9. Exactly the place, the camera position, the framing and the orange-pink dusk light of image 1.
Change only how the motorcycle of image 1 is parked: parallel to the kerb of the footpath, its front facing toward the camera, standing on its kickstand. The motorcycle itself stays exactly as in image 1.
- Aoy (image 2, image 3, image 4): sitting side-saddle on the seat of the motorcycle, both legs together on the footpath side, her face turned three-quarters to the left, toward Win.
- Win (image 5, image 6): standing on the footpath beside the motorcycle, in profile to the camera, looking to the right at Aoy.
Both of them have taken their helmets off: Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor sits on the seat in front of Aoy.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- v6 ยิง Seedream 5.5 · 3.3 แต้ม · run 7554ac49 · asset 26ba6ecb · `EP04/refs/SB04-30_still_v6.png` · ภาพรถ user asset 1b955ecb
- v6 ตรวจ: รถเอียง ไม่ขนานฟุตบาท · อลิซนั่งพิง ขาลงฝั่งถนน · หมวกดำแขวนแฮนด์ (ไม่ได้วางเบาะ)

## v7 · user "รถไม่ขนานฟุตบาท ถ้าขนาน อลิซจะนั่งหันหน้ามา 3/4 ซ้ายได้" → เขียนรถขนานให้ชัด · อลิซนั่งข้าง ขาห้อยฝั่งฟุตบาท ตัว+หน้าหัน 3/4 ซ้าย
```
A still frame from a live-action Thai drama, 16:9. Exactly the place, the camera position, the framing and the orange-pink dusk light of image 1.
Change only where and how the motorcycle of image 1 is parked: closer to the camera, right in front of the dorm's glass entrance, right against the kerb of the footpath, its whole length running straight along the kerb line, exactly parallel to it, its front wheel pointing toward the foreground, aimed just past the camera on the right side of the frame, standing on its kickstand. The motorcycle itself stays exactly as in image 1.
- Aoy (image 2, image 3, image 4): sitting sideways on the seat of the motorcycle, both legs together hanging down on the footpath side, so her body and her face turn three-quarters to the left, toward Win.
- Win (image 5, image 6): standing on the footpath right in front of the dorm's glass entrance, beside the motorcycle, in profile to the camera, looking to the right at Aoy.
Both of them have taken their helmets off: Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor lies on the seat in front of Aoy.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- v7 user "ล้อไม่ได้ชี้มาทางกล้อง แต่เฉียดกล้องทางขวาเฟรม" → ล้อหน้าชี้มาหน้าฉาก เฉียดกล้องไปทางขวาเฟรม
- v7 user "เลื่อนทั้งรถและคนเข้ามาใกล้กล้อง ให้วินยืนตรงหน้าประตูเข้าหอพัก" → รถจอดใกล้กล้องขึ้น หน้าประตูกระจกหอ · วินยืนบนฟุตบาทตรงหน้าประตูกระจก
- v7 ยิง · 3.3 แต้ม · run 21e7d6ee · asset f8522c31 · `EP04/refs/SB04-30_still_v7.png`
- v7 ตรวจ: ประตูกระจกกลายเป็น 2 ชุด (user) · หมวกดำอยู่บนถัง · อลิซหันเกือบเต็มข้าง

## v8 · user "ประตูกระจกหอพักกลายเป็นมี 2 ประตู ทำไงดี · สลับให้วินเป็นคนนั่งแทนที่อลิซ แล้วให้อลิซไปยืนพิงตรงขอบกำแพงขาว ทั้งคู่อยู่ใกล้กันขึ้น"
```
A still frame from a live-action Thai drama, 16:9. Exactly the place, the camera position, the framing and the orange-pink dusk light of image 1. The glass entrance of the dorm stays exactly as in image 1, one single glass door, unchanged.
Change only where and how the motorcycle of image 1 is parked: closer to the camera, right in front of the dorm's glass entrance, right against the kerb of the footpath, its whole length running straight along the kerb line, exactly parallel to it, its front wheel pointing toward the foreground, aimed just past the camera on the right side of the frame, standing on its kickstand. The motorcycle itself stays exactly as in image 1.
The two of them are close to each other:
- Win (image 5, image 6): sitting sideways on the seat of the motorcycle, both feet on the footpath side, turned three-quarters away from the camera, toward Aoy.
- Aoy (image 2, image 3, image 4): standing on the footpath, leaning back against the edge of the white wall, her face turned three-quarters to the right, toward Win.
Both of them have taken their helmets off: Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor rests on the fuel tank.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- ผมเติม: ประตู → "ประตูกระจกเหมือนรูป 1 บานเดียว ไม่เปลี่ยน" · รถจอดข้างมุมกำแพงขาว (ให้อลิซพิงใกล้ๆ) · วินนั่งข้าง เท้าฝั่งฟุตบาท หันตัวหาอลิซ · อลิซหันหน้า 3/4 ขวาหาวิน · หมวกดำวางบนถัง (ตามที่ v7 ออกมา)
- v8 user "รถจอดที่เดิม ให้วินหันข้าง 3/4 หลังไปหาอลิซ" → รถกลับไปหน้าประตูกระจก (ตำแหน่ง v7) · วินหันหลังให้กล้อง 3/4 ไปหาอลิซ
- v8 ยิง · 3.3 แต้ม · run ac214b0f · asset 02e5e23a · `EP04/refs/SB04-30_still_v8.png`
- v8 ตรวจ: ไม่ตรงทุกข้อ (อลิซพิงขอบประตูกระจก ไม่ใช่กำแพงขาว · วินนั่งคร่อม หันหน้าเข้ากล้อง · รถถอยไกล · ประตูยัง 2 ชุด · หมวกขาวอยู่ในมืออลิซ) · ผมรายงานผิดว่า 2 ข้อตรง → user "ดูไงวะได้ตามที่สั่ง"

## v9 · user "เอาข้อ 2 ใช้ v7 เป็นรูปตั้งต้น" → image 1 = v7 (gen/21e7d6ee/0.png) · สั่งแค่สลับคน · เรฟ 6 รูป: 1 v7 · 2/3/4 อลิซ · 5/6 วิน
```
A still frame from a live-action Thai drama, 16:9. Exactly image 1: the same place, camera position, framing, light, motorcycle and helmets, everything the same. Only the two people change places:
- Win (image 5, image 6): sitting sideways on the seat of the motorcycle, exactly where Aoy sits in image 1, both feet on the footpath side, turned three-quarters away from the camera, toward Aoy.
- Aoy (image 2, image 3, image 4): standing on the footpath close to Win, leaning back against the corner of the white wall where it meets the footpath, her face turned three-quarters to the right, toward Win.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 4. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- ผมเติม: มุมกำแพงขาว = มุมขวาของกำแพงขาวที่ติดฟุตบาท (ขวาของตู้จดหมาย) · ประตูกระจกใน v7 มี 2 ชุดอยู่แล้ว ภาพนี้จะติดมาด้วย
- v9 ยิง · 3.3 แต้ม · run 8dae0050 · asset b64f4bc7 · `EP04/refs/SB04-30_still_v9.png`
- v9 ตรวจ: วินหันข้างเต็ม (ไม่ใช่หลัง 3/4) · อลิซยืนหน้าตู้จดหมาย ไม่ได้พิงมุมกำแพง · ประตู 2 ชุด (ติดจาก v7)

## v10 · user ส่งรูประบายแดง `refs/SB04-30_pose_masked_user.jpg` *"ใช้รูปนี้เจนอีกที ได้มั้ย? เอาเป็นเรฟpose"*
รูป: อลิซนั่งพิงเบาะรถด้านข้าง ขาลงฝั่งฟุตบาท · วินยืนฝั่งถนน ข้างหัวรถ หันหลัง 3/4 ให้กล้อง หันหาอลิซ · หมวกขาวแขวนแฮนด์ หมวกดำบนถัง · แท่งแดงใหญ่ปิดช่วงประตูกระจก + แดงปิดหน้า/ตัว
image 1 = v7 (ฉาก/แสง) · image 2 = รูปโพส user (ยังไม่อัป) · 3/4/5 อลิซ · 6/7 วิน
```
A still frame from a live-action Thai drama, 16:9. The place, the camera position, the framing and the orange-pink dusk light of image 1.
Image 2 is the pose reference: the motorcycle, the two helmets and the two people are placed and posed exactly as in image 2. The red patches in image 2 are only masks; the faces, the clothes and the place come from the other references.
- Aoy (image 3, image 4, image 5): half-sitting sideways on the seat of the motorcycle, leaning back on it, both legs on the footpath side, looking at Win, exactly as the woman in image 2.
- Win (image 6, image 7): standing on the road beside the front of the motorcycle, turned three-quarters away from the camera, toward Aoy, exactly as the man in image 2.
Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor rests on the fuel tank, as in image 2.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 5. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```

## v10b · user "ปิดให้เหลือคู่เดียวแบบในรูป หน้าหอพักที่ไม่มีคน ไม่ใช่รูป v7 และส่งรูปมอไซค์ไปด้วยเพราะอันนี้รูปเริ่มเพี้ยน" → image 1 = ภาพรถ user ไม่มีคน (ref/9750df4f) · image 2 = รูปโพส (asset 07320665 · ref/80a0e4f9) · 3/4/5 อลิซ · 6/7 วิน · 8 มอไซค์ (ref/c59c2e67) · ประตูกระจกคู่เดียวตามรูป 1
```
A still frame from a live-action Thai drama, 16:9. The place, the camera position, the framing and the orange-pink dusk light of image 1. The glass entrance of the dorm is one single pair of glass doors, exactly as in image 1.
Image 2 is the pose reference: the motorcycle, the two helmets and the two people are placed and posed exactly as in image 2. The red patches in image 2 are only masks; the faces, the clothes, the doors and the place come from the other references.
- Aoy (image 3, image 4, image 5): half-sitting sideways on the seat of the motorcycle, leaning back on it, both legs on the footpath side, looking at Win, exactly as the woman in image 2.
- Win (image 6, image 7): standing on the road beside the front of the motorcycle, turned three-quarters away from the camera, toward Aoy, exactly as the man in image 2.
The motorcycle 100% matches image 8. Aoy's glossy white open-face helmet with a chrome rim hangs on the handlebar, and Win's matte black open-face helmet with a clear visor rests on the fuel tank, as in image 2.
Each person 100% matches their own reference for the face, the hair, the body and the clothes; Aoy's opaque jet-black tights exactly as in image 5. Real people, natural skin, natural light. Every person has two arms and two legs, natural and correct.
```
- v10b ราคา 4.0 (quote 2e049ac1 · key sb04-30-still-v10b-seedream · หมดอายุ 04:05Z) · รอ "ยิง"
- v10b ยิง · 4.0 แต้ม · run a84b92e3 · asset 9f3e9143 · `EP04/refs/SB04-30_still_v10b.png`
- v10b user "ถ้าครอปรูปนี้เอาประตูที่ผิดออกไป แล้วใช้เป็นเรฟ เจน บ็อกต่อไปเลยจะได้มั้ย? หน้าอลิซก็ยังเพี้ยนนะ ถมหน้า?" → ครอปตัดซ้าย (x≥894) `refs/SB04-30_still_v10b_crop.jpg` 1921×1584 · ถมหน้าอลิซสีฟ้า `refs/SB04-30_still_v10b_crop_mask.jpg`
- user เลือกภาพ `refs/SB04-30_pose_redface_user.jpg` (1400×788 · 16:9 · ครอปตัดประตู + ถมหน้าอลิซสีแดง) เป็นเรฟคลิป SB04-30

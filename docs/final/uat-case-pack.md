# Final Sprint — Independent UAT

Updated 3 December 2026 (Asia/Bangkok). **PASS: 6 cases / 30 actions.**

| Shared record | Value |
|---|---|
| URL | https://regmeup-nxoa6mi4ha-as.a.run.app |
| Testers | Kawinpop Churari (softkoi): 01–03; Benjamin Garforth: 04–06 |
| Browser | Chrome Incognito; OS/browser version not recorded |
| UAT version | SHA/revision at execution: PENDING confirmation |
| Release checkpoint | main614fc2d / run46932263482 / regmeup-00011-6gs; recorded separately from UAT |
| Scope | Manual actions below match supplied images; Contract/AC/STS remain unchanged |
| Remaining | Final tester decision, missing metadata and cloud retention — [handoff](handoff.md) |

This manual round does not verify DB actor/history/no-write, cutoff/stale/capacity denial, replacement/removal, exact adjacency, exhaustive routes/viewports or full keyboard/screen-reader behavior. Earlier broader cases are retained in the [QA plan](../sprints/sprint-3/final-qa-uat.md#uat-scenario-checklist).

Image URLs target `main` and are prepared for the documentation merge. The report source is [Sprint-03 D.3](https://docs.google.com/document/d/10hasduyk-67Tx8JXNkQesLA5q509kPq_N0FGYTxY6LE/edit?tab=t.lj7el5q397in).

## FINAL-UAT-01 — Participant registers, cancels and re-registers

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- บัญชี P1 และ Organizer O1 ใช้งานได้

- มีกิจกรรมสาธารณะที่ยังรับสมัคร ไม่เต็ม และยังไม่ถึงเวลาเริ่มหรือเวลาปิดรับสมัคร

- ใช้ข้อมูลสังเคราะห์ จด event ID, registration ID ก่อนยกเลิก และ registration ID หลังสมัครใหม่

- **วันที่และเวลา / timezone:** 3 ธ.ค. 2026: สมัคร 14:24 / ยกเลิก 14:25 / สมัครใหม่ 14:26 (Asia/Bangkok, UTC+7); เวลาเริ่ม–จบ session ไม่ปรากฏ
- **Event ID / old registration ID / new registration ID:** กิจกรรม UAT-01; old registration 56cfdb4b-0f05-4858-8c07-9c3362f1bfaa → new registration 30a4cd7f-8031-4fc7-b3a3-4891d972ecf8; event ID ดู URL ใน Figure S3-UAT01-01/05

### Expected

- การสมัครครั้งแรกสำเร็จและมี registration ID

- หลังยกเลิก รายการแรกยังปรากฏเป็น CANCELLED

- การสมัครใหม่สร้างรายการ ACTIVE ที่มี ID ต่างจากรายการเดิม

- Participant เห็นรายการ CANCELLED เดิมและ ACTIVE ใหม่; O1 เห็นรายการ ACTIVE ปัจจุบันในรายชื่อผู้ลงทะเบียน

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | P1 เปิดกิจกรรมที่เลือก ตรวจวันเวลา สถานที่ และสถานะรับสมัคร แล้วกด Register หนึ่งครั้ง | PASS — ก่อนสมัครมี 20/20 ที่นั่งและ Register |
| 2 | เปิด My Registrations หรือ View registration แล้วบันทึก registration ID และสถานะ | PASS — ACTIVE เดิม สมัคร 3 ธ.ค.14:24 |
| 3 | P1 ยกเลิกรายการก่อนเวลาเริ่มกิจกรรม และยืนยันการยกเลิก | PASS — ID เดิม CANCELLED 14:25 ประวัติยังอยู่ |
| 4 | กลับไปกิจกรรมเดิมและสมัครอีกครั้งก่อนเวลาปิดรับสมัคร | PASS — ACTIVE ใหม่ 14:26 ID ต่างจากเดิม |
| 5 | เปิดรายการเดิมและรายการใหม่ เปรียบเทียบ ID และสถานะ แล้วให้ O1 ตรวจรายชื่อผู้ลงทะเบียนของกิจกรรม | PASS — ภาพ Participant คงสองประวัติ; Organizer เห็น ACTIVE 1/capacity 20/remaining 19 |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT01-01 — ก่อนสมัคร กิจกรรม UAT-01 เหลือ 20 จาก 20 ที่นั่ง | [01.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-01/01.png>) |
| Figure S3-UAT01-02 — สมัครครั้งแรก ACTIVE เวลา 14:24 | [02.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-01/02.png>) |
| Figure S3-UAT01-03 — ยกเลิกรายการเดิม เวลา 14:25 | [03.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-01/03.png>) |
| Figure S3-UAT01-04 — สมัครใหม่ ACTIVE และเก็บ CANCELLED เดิม | [04.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-01/04.png>) |
| Figure S3-UAT01-05 — Organizer ตรวจรายการ ACTIVE ปัจจุบัน | [05.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-01/05.png>) |

## FINAL-UAT-02 — Organizer checks in an ACTIVE registration

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- O1 เป็นเจ้าของกิจกรรมที่อยู่ในช่วงเปิดให้ check-in ตามเวลาจริงของ server

- P1 มีรายการลงทะเบียนสถานะ ACTIVE ของกิจกรรมนั้น

- ใช้ event ID และ registration ID ของรายการ ACTIVE ตามภาพ พร้อมภาพ API สำหรับเทียบ attendance ID และเวลาเช็กชื่อ

- **วันที่และเวลา / timezone:** 3 ธ.ค. 2026: checked in14:38:38 (Asia/Bangkok, UTC+7); API serverNow07:40:58.919Z
- **Event ID / ACTIVE registration ID / attendance ID:** event1135c45d-5fb4-4565-9cd2-1f3cd7aeccb3; registration26578aa5-f119-4038-8224-d79036a71dc9; attendancece6d8a2d-5895-409c-ac00-5797109faf96

### Expected

- O1 เปิดหน้า Check-in ของกิจกรรมที่ทดสอบและเห็นรายการลงทะเบียนที่เลือกได้

- การยืนยันสำเร็จ แถว P1 แสดง checked-in พร้อมเวลาที่บันทึก

- หน้าตรวจซ้ำแสดงสถานะเช็กชื่อและเวลาเดิมตรงกับภาพหลังบันทึก

- ผล API มี registration ID และ attendance ID พร้อม checkedInAt ที่ตรงกับเวลาเช็กชื่อบน UI; ไม่ตรวจ checkedInBy หรือ capacity ก่อน–หลังใน manual UAT รอบนี้

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | O1 เปิด My Events แล้วเปิด Check-in ของกิจกรรม | PASS — เจ้าของเปิด Check-in; ACTIVE 1/attended0 |
| 2 | ตรวจว่า P1 และรายการลงทะเบียนที่ถูกต้องอยู่ในรายชื่อ และยังไม่ถูกเช็กชื่อ | PASS — Demo Participant ยัง Not checked in |
| 3 | เปิดหน้าต่างยืนยันของ P1 ตรวจชื่อและรายการ แล้วกดยืนยันหนึ่งครั้ง | PASS — ยืนยันแล้ว Check-in saved; Checked in 1 |
| 4 | สังเกตสถานะและเวลาที่แสดง แล้วโหลดหน้าใหม่หรือออกและเปิด Check-in อีกครั้ง | PASS ตามภาพอ่านกลับ — Checked in 1 เวลาเดิม 14:38:38; เวลา reload ไม่ระบุ |
| 5 | เปิดผลตอบกลับ API แล้วเทียบ registration ID, attendance ID และเวลาเช็กชื่อกับข้อมูลบนหน้าจอ | PASS — API แสดง registration ID, attendance ID และ checkedInAt ตรงกับเวลา 14:38:38 น. บนหน้าจอ |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT02-01 — ก่อนเช็กอิน ACTIVE 1 / Checked in 0 | [01.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-02/01.png>) |
| Figure S3-UAT02-02 — หน้าต่างยืนยัน Check-in | [02.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-02/02.png>) |
| Figure S3-UAT02-03 — บันทึกเช็กอินสำเร็จ เวลา 14:38:38 | [03.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-02/03.png>) |
| Figure S3-UAT02-04 — อ่านสถานะเช็กอินกลับ | [04.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-02/04.png>) |
| Figure S3-UAT02-05 — API เชื่อม registration และ attendance | [05.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-02/05.png>) |

## FINAL-UAT-03 — Organizer reviews the attendance report

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- กิจกรรมของ O1 มี P1 ที่มีรายการ ACTIVE และข้อมูล attendance ที่บันทึกแล้ว

- เตรียมให้ P1 มีรายการ ACTIVE ปัจจุบัน โดยไม่สร้างประวัติที่ขัดกับ Contract

- จด event ID, ชื่ออ้างอิงของ Participant, registration/attendance IDs และยอดที่คาดหวังจากข้อมูลที่เตรียมจริง

- **วันที่และเวลา / timezone:** 3 ธ.ค. 2026 ตามข้อมูลเช็กอินที่แสดง; เวลาเปิด/โหลดรายงานใหม่ยังไม่ระบุ
- **Event ID / participant alias / record references:** UAT-02-test / event1135c45d-5fb4-4565-9cd2-1f3cd7aeccb3 / Demo Participant; registration และ attendance อ้างอิง UAT-02
- **Expected counts จาก fixture จริง:** Registered 1 / Cancelled 0 / Attended 1; Participant ปัจจุบัน ACTIVE หนึ่งคน

### Expected

- P1 ถูกนับเป็น Registered หนึ่งคนและ Attended หนึ่งคน

- P1 ไม่ถูกนับเป็น Cancelled ขณะที่มีรายการลงทะเบียน ACTIVE

- แสดงหนึ่งแถวต่อคน และเวลาเช็กชื่อตรงกับข้อมูลที่บันทึก

- ภาพรายงานที่ตรวจซ้ำแสดงยอดและเวลาเช็กชื่อเดิม; error/empty states ไม่อยู่ในขอบเขตเคสนี้

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | O1 เปิด Attendance report ของกิจกรรม | PASS — เปิด Attendance report ของ UAT-02-test ได้ |
| 2 | อ่านยอด Registered, Cancelled และ Attended | PASS — Registered 1 / Cancelled 0 / Attended 1 |
| 3 | ตรวจแถวของ P1 และเวลาเช็กชื่อ แล้วเทียบกับรายการ ACTIVE และข้อมูล attendance ที่ยืนยันใน UAT-02 | PASS — Demo Participant ACTIVE หนึ่งแถว เวลา 14:38:38 ตรง UAT-02 |
| 4 | โหลดรายงานใหม่ แล้วตรวจยอดและรายละเอียดอีกครั้ง | PASS ตามภาพตรวจซ้ำ — ยอด/เวลาเดิม; เวลา reload ไม่ระบุ |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT03-01 — รายงาน Registered 1 / Cancelled 0 / Attended 1 | [01.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-03/01.png>) |
| Figure S3-UAT03-02 — รายงานหลังตรวจซ้ำ | [02.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-03/02.png>) |

## FINAL-UAT-04 — Verify role and ownership denial

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- O1 เป็นเจ้าของกิจกรรมที่มีข้อมูลส่วนตัวเกี่ยวกับการลงทะเบียน check-in และรายงาน

- ใช้บัญชี P1 บทบาท Participant, I1 บทบาท Instructor, O2 บทบาท Organizer ต่างเจ้าของ และ session ที่ยังไม่ login สำหรับ Anonymous; การยืนยัน Instructor assignment ไม่อยู่ในขอบเขตเคสนี้

- เตรียม URL ของหน้าที่จำกัดสิทธิ์ในกิจกรรมของ O1 และแยก browser profiles/sessions ตามบทบาท

- **วันที่และเวลา / timezone:** ไม่ปรากฏเวลาเก็บภาพที่ยืนยันได้
- **Event ID / role aliases / routes tested:** Anonymous: my-registrations, report, check-ins → Login; P1/I1: report/check-ins; O2/O1: registrations; supplemental Report API: event `1135c45d-5fb4-4565-9cd2-1f3cd7aeccb3`, `GET /api/organizer/events/1135c45d-5fb4-4565-9cd2-1f3cd7aeccb3/report?page=1`. ภาพ API ส่งเพิ่มเติมโดยผู้ใช้ตามขั้นตอน Participant; ตัวภาพไม่แสดงชื่อบัญชี.

### Expected

- Anonymous เห็นหน้า Login เมื่อเปิดหน้าที่ระบุ และไม่เห็นข้อมูลส่วนตัวบนหน้าจอ

- P1 และ I1 เห็น Access Denied บน Report และ Check-in โดยไม่มีข้อมูลรายงานหรือรายชื่อปรากฏ; การเรียก Report API ด้วย Participant ถูกปฏิเสธด้วย HTTP 403.

- O1 อ่าน Registrations ของตนได้ และคำขออ่านรายชื่อที่ปรากฏใน Network ตอบ HTTP 200

- O2 เห็น Event not found บน Registrations ของ O1 โดยไม่เห็นรายชื่อ. หลักฐาน API เพิ่มเติมครอบคลุม Report 403 เท่านั้น; no-write และสิทธิ์ครบทุกหน้าไม่อยู่ในขอบเขตเคสนี้.

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | Anonymous เปิด My Registrations, Report และ Check-in แล้วตรวจว่าระบบแสดงหน้า Login | PASS — Anonymous เปิด My Registrations, Report และ Check-in แล้วถูกส่งไปหน้า Login; ไม่เห็นข้อมูลส่วนตัว |
| 2 | P1 เปิด Report และ Check-in ของ Organizer แล้วตรวจข้อความปฏิเสธการเข้าถึง พร้อมเรียก Report API โดยตรง | PASS — UI แสดง Access Denied; ภาพ API เพิ่มเติมแสดง Request URL, HTTP 403 และ `{"error":{"code":"FORBIDDEN","message":"Access denied."}}` |
| 3 | I1 ใช้บัญชี Instructor เปิด Report และ Check-in ของ Organizer แล้วตรวจข้อความปฏิเสธการเข้าถึง | PASS — บัญชี I1 บทบาท Instructor เห็น Access Denied บน Report และ Check-in ตามภาพ |
| 4 | O2 เปิด Registrations ของกิจกรรม O1 แล้วตรวจว่าไม่เห็นรายชื่อผู้ลงทะเบียน | PASS — O2 เห็น Event not found บน Registrations และไม่เห็นข้อมูลผู้ลงทะเบียน; ยืนยันเฉพาะหน้านี้ |
| 5 | O1 เปิด Registrations ของตน ตรวจรายชื่อและยอดสรุป พร้อม Network ของคำขออ่านรายชื่อที่สำเร็จ | PASS — O1 เปิด Registrations ได้; ACTIVE 1 / capacity 20 / remaining seats 19; Network แสดง registrations?page=1 ตอบ HTTP 200 |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT04-01(a) — Anonymous ถูกส่งไปหน้า Login เมื่อเปิด my-registrations | [01(a).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/01%28a%29.png>) |
| Figure S3-UAT04-01(b) — Anonymous เปิดหน้า Report แล้วถูกส่งไปหน้า Login | [01(b).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/01%28b%29.png>) |
| Figure S3-UAT04-01(c) — Anonymous เปิดหน้า Check-ins แล้วถูกส่งไปหน้า Login | [01(c).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/01%28c%29.png>) |
| Figure S3-UAT04-02(a) — Participant เปิดหน้า Report | [02(a).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/02%28a%29.png>) |
| Figure S3-UAT04-02(b) — Participant เปิดหน้า Check-ins | [02(b).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/02%28b%29.png>) |
| Figure S3-UAT04-03(a) — Instructor เปิดหน้า Report | [03(a).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/03%28a%29.png>) |
| Figure S3-UAT04-03(b) — Instructor เปิดหน้า Check-ins | [03(b).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/03%28b%29.png>) |
| Figure S3-UAT04-04 — Organizer O2 เปิดหน้า Registrations | [04.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/04.png>) |
| Figure S3-UAT04-05 — Organizer O1 เปิดหน้า Registrations พร้อม Network | [05.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/05.png>) |
| Figure S3-UAT04-06 — Report API ตอบ HTTP 403 พร้อม FORBIDDEN / Access denied | [06.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/06.png>) |

## FINAL-UAT-05 — Layout, visible focus and status messages

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- หน้าเว็บที่ทดสอบใช้งานได้ตาม URL ในภาพ; รุ่นที่ทดสอบยังบันทึกเป็นรอยืนยันเมื่อภาพไม่แสดง

- ใช้ภาพ desktop ที่มีและภาพ DevTools Responsive ขนาด 320 × 390 px; ไม่กำหนดความกว้าง 390 px เป็นเกณฑ์ของรอบนี้

- ใช้ภาพ Events, loading, Report ที่แสดง Access Denied และ Login ที่แสดงข้อผิดพลาด; ไม่ต้องเตรียม empty state เพิ่ม

- ใช้ข้อมูลสังเคราะห์ และไม่บันทึกข้อมูลส่วนบุคคลในภาพหลักฐาน

- **วันที่และเวลา / timezone:** PENDING

### Expected

- ภาพ desktop และ 320 × 390 px แสดงเนื้อหาและส่วนควบคุมในบริเวณที่ถ่ายได้อ่านเข้าใจ; ไม่สรุป layout นอกบริเวณภาพ

- ภาพ Events แสดงกรอบ focus ที่ลิงก์ Events ชัดเจน; ไม่ตรวจลำดับ keyboard หรือ focus หลังปิด dialog

- ข้อความกำลังโหลด การปฏิเสธสิทธิ์ และข้อผิดพลาด Login แสดงแยกกันและอ่านได้

- มีการบันทึกชื่อหน้า สถานะ และรูปอ้างอิงที่ตรงกับสิ่งที่เห็น โดยไม่เติมผลการโต้ตอบที่ภาพไม่แสดง

- สรุปได้เฉพาะส่วนหน้าจอและ viewport ในภาพ; ไม่รับรองทุกอุปกรณ์หรือ keyboard/screen-reader/WCAG compliance

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | ระบุหน้าที่ปรากฏในชุดภาพ ได้แก่ Events, Organizer Report และ Login | PASS — ระบุหน้าที่ตรวจได้จากภาพ: Events, Organizer Report และ Login |
| 2 | ตรวจ layout และการอ่านข้อความในส่วนที่ปรากฏบนภาพ desktop และ viewport 320 × 390 px | PASS — ภาพ desktop และ DevTools 320 × 390 px แสดงเนื้อหาและส่วนควบคุมที่อ่านได้ในบริเวณที่ถ่าย |
| 3 | ตรวจว่าภาพ Events แสดงกรอบ focus ที่ลิงก์ Events มองเห็นได้ | PASS — ภาพ 03 แสดงกรอบ focus ที่ลิงก์ Events มองเห็นได้ |
| 4 | อ่านข้อความ Checking session..., Access Denied และ Incorrect email or password. จากภาพแต่ละสถานะ | PASS — ภาพแสดง Checking session..., Access Denied และ Incorrect email or password. เป็นข้อความแยกตามสถานะ |
| 5 | บันทึกผลที่เห็นพร้อมอ้างอิงรูปและชื่อหน้าของแต่ละสถานะ | PASS — มีการบันทึกชื่อหน้า สิ่งที่เห็น และรูปอ้างอิงตรงกับชุดภาพ |
| 6 | ระบุ browser, viewport และเส้นทางจากข้อมูลที่มองเห็นในภาพ โดยคงข้อมูลที่ไม่แสดงเป็นรอยืนยัน | PASS — ระบุ Chrome Incognito, หน้าที่ตรวจ และ viewport 320 × 390 px ได้จากภาพ; ข้อมูลเวอร์ชัน browser/OS/วันเวลา/รุ่นที่ไม่แสดงคงรอยืนยัน |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT05-01 — หน้า Events บนจอ desktop (viewport ไม่ปรากฏ) | [01.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/01.png>) |
| Figure S3-UAT05-02 — หน้า Events ที่ viewport 320 × 390 px | [02.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/02.png>) |
| Figure S3-UAT05-03 — เห็น focus ที่ลิงก์ Events | [03.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/03.png>) |
| Figure S3-UAT05-04(a) — สถานะกำลังโหลด | [04(a).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/04%28a%29.png>) |
| Figure S3-UAT05-04(b) — ปฏิเสธการเข้าถึงรายงาน | [04(b).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/04%28b%29.png>) |
| Figure S3-UAT05-04(c) — ข้อความผิดพลาดหน้าเข้าสู่ระบบ | [04(c).png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-05/04%28c%29.png>) |

## FINAL-UAT-06 — Review selected F05, F06 and F09 paths

**Method:** Manual user-facing independent UAT
**Status:** PASS

### Test data

- O1 เป็นเจ้าของกิจกรรม FINAL-UAT-06-TEST และกิจกรรมทดสอบเวลาทับซ้อน/ไม่ทับซ้อนตามภาพ

- P1 มีรายการลงทะเบียน ACTIVE; I1 เป็น Instructor ที่พร้อมรับมอบหมาย; O2 เป็น Organizer คนอื่น

- ใช้อ้างอิง event/registration IDs, browser และ URL ที่ภาพแสดง; รุ่นและ assignment ID ที่ไม่ปรากฏคงรอยืนยัน

- เลือกเฉพาะเส้นทางที่มีภาพตาม actions ด้านล่าง; ไม่รวม cutoff, stale version, capacity ต่ำกว่า ACTIVE, เปลี่ยน/ถอน Instructor, DB history และเวลาต่อกันพอดี

- **วันที่และเวลา / timezone:** 3 ธ.ค. 2026: สมัครและยกเลิกเวลา 16:04 น. (Asia/Bangkok, UTC+7) ตามเวลารายการในภาพ; เวลาเริ่ม–จบทดสอบไม่ระบุ
- **Selected F05/F06/F09 paths and record IDs:** FINAL-UAT-06-TEST: event 157f0cc2-e6f0-4971-81cd-61fb9d3e7538; registration d75f0f8f-acb5-4dcf-b0ce-45091d714dba; OVERLAP: event 3ec803cc-9246-4627-a33b-cc9f930b5f0b; CONTINUE: event 7e1757bd-fae0-4d0b-b0cb-4fefbc46fe65; assignment ID ไม่ปรากฏ

### Expected

- F05 รายการเดิมเปลี่ยนจาก ACTIVE เป็น CANCELLED และประวัติยังปรากฏใน My Registrations

- F06 ค่า capacity 11 ในหน้า Edit ตรงกับค่าที่แสดงใน My Events/รายละเอียดกิจกรรม

- F09 แสดง Demo Instructor เป็นผู้สอนปัจจุบันพร้อมข้อความบันทึกสำเร็จ; My Teaching แสดงงานที่ได้รับมอบหมาย

- งานเวลาทับซ้อนแสดงข้อความ Instructor ไม่ว่าง; งานที่เริ่มหลังงานเดิม 1 นาทีมอบหมายได้; O1 อ่าน Registrations ได้ และ O2 เห็น Event not found

- ผลเป็น PASS เฉพาะเส้นทางตามภาพ ไม่รับรองเวลา adjacency ที่ตรงพอดี ประวัติในฐานข้อมูล หรือกรณีปฏิเสธที่ไม่ได้ทำ

### Actions and actual results

| # | Action | Actual |
|---|---|---|
| 1 | P1 เปิดรายการ ACTIVE แล้วยกเลิกก่อนกิจกรรมเริ่ม ตรวจว่ารายการเดิมเป็น CANCELLED และยังแสดงใน My Registrations | PASS — ภาพ 01–03 แสดง registration เดิมเปลี่ยน ACTIVE → CANCELLED เวลา 16:04 น. และยังปรากฏใน My Registrations |
| 2 | O1 เปิด Edit ของกิจกรรม กรอก capacity 11 แล้วตรวจค่าที่แสดงใน My Events หรือหน้ารายละเอียด | PASS — ภาพ 04 กรอก capacity 11 และภาพ 05/07/11 แสดงค่า 11 ตรงกัน |
| 3 | O1 มอบหมาย Demo Instructor แล้วตรวจ Current Instructor และข้อความ Assignment saved. | PASS — ภาพ 06 แสดง Current Instructor เป็น Demo Instructor พร้อมข้อความ Assignment saved. |
| 4 | I1 เปิด My Teaching/รายละเอียดงาน; O1 ลองมอบหมาย Instructor คนเดิมในงานเวลาทับซ้อนและงานที่เริ่มหลังงานเดิม 1 นาที แล้วตรวจผลบนหน้า | PASS — ภาพ 07/10 แสดงงานใน My Teaching; ภาพ 08 ปฏิเสธเวลาทับซ้อน และภาพ 09 มอบหมายงานที่เริ่มหลังงานเดิม 1 นาทีได้ |
| 5 | O1 เปิด Registrations แล้วอ่าน ACTIVE/capacity/remaining seats; O2 เปิด URL Registrations ของกิจกรรมเดียวกันและตรวจผลปฏิเสธ | PASS — O1 อ่าน Registrations ได้ ACTIVE 0 / capacity 11 / remaining seats 11 (ภาพ 11); O2 เปิด URL เดียวกันแล้วเห็น Event not found (ภาพ 12) |

### Evidence

| Figure | Main image URL |
|---|---|
| Figure S3-UAT06-01 — ก่อนยกเลิก รายการของ Demo Participant เป็น ACTIVE | [01.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/01.png>) |
| Figure S3-UAT06-02 — ยกเลิกสำเร็จ รายการเดิมเป็น CANCELLED เวลา 16:04 น. | [02.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/02.png>) |
| Figure S3-UAT06-03 — My Registrations ยังแสดงประวัติ CANCELLED ของรายการเดิม | [03.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/03.png>) |
| Figure S3-UAT06-04 — Organizer กรอก capacity 11 ขณะมี ACTIVE 0 | [04.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/04.png>) |
| Figure S3-UAT06-05 — My Events อ่านกลับได้ Registered 0 / capacity 11 / seats left 11 | [05.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/05.png>) |
| Figure S3-UAT06-06 — มอบหมาย Demo Instructor สำเร็จ และแสดง Assignment saved. | [06.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/06.png>) |
| Figure S3-UAT06-07 — Instructor เปิดรายละเอียดงานที่ได้รับมอบหมายได้ | [07.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/07.png>) |
| Figure S3-UAT06-08 — งานเวลาทับซ้อนถูกปฏิเสธ และยังไม่มี Instructor ที่ได้รับมอบหมาย | [08.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/08.png>) |
| Figure S3-UAT06-09 — งาน CONTINUE มอบหมายสำเร็จ โดยเริ่มหลังงานเดิม 1 นาที | [09.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/09.png>) |
| Figure S3-UAT06-10 — My Teaching แสดงงานเดิมและงาน CONTINUE | [10.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/10.png>) |
| Figure S3-UAT06-11 — O1 อ่านรายชื่อได้ ACTIVE 0 / capacity 11 / remaining seats 11 | [11.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/11.png>) |
| Figure S3-UAT06-12 — O2 เปิด URL เดียวกับ O1 แล้วเห็น Event not found | [12.png](<https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-06/12.png>) |

## Acceptance and retest

Final independent release decision and UAT SHA/revision: PENDING. No defect-fix retest is supplied; UAT-06 reviews selected paths. Full release/submission fields are in [handoff](handoff.md).

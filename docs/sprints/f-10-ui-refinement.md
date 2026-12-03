# F-10 — cross-feature UI refinement plan

Current status (3Dec2026): main614fc2d; release CI93/137/112, typecheck/build/Docker PASS; deployment PASS; manual UAT: 6/6 cases PASS (tested revision confirmation pending). [Latest records](../final/README.md). Older dated checkpoints below retain their original versions.

Current integration 2Dec2026: PR78 implementation was [approved by JeffMerry](https://github.com/JeffMerry/reg-me-up/pull/78#pullrequestreview-6152288871) on runtime headead682c and merged as7d735ec. [CI 46893793650](https://github.com/JeffMerry/reg-me-up/actions/runs/46893793650) passes 93 unit/137 integration/112 browser plus build/Docker. Earlier CI 51/pending-review entries retain their checkpoint dates. Independent UAT is still NOT RUN; actual readiness is in the [Final Product DoD](../final/product-dod.md).

| Item | Value |
|---|---|
| Version / date | 0.6 / 2026-12-02 |
| State | UI-01 and UI-02 implemented; Organizer Event Registrations table styling aligned; current PR CI passes; final implementation review and independent UAT pending |
| Scope | Final visual and interaction refinement across the implemented product UI |
| Dependencies | F-01–F-09 integrated; functional defects and required behavior are already resolved under their owning features |
| Issue / owner / reviewer | [GitHub Issue #73](https://github.com/JeffMerry/reg-me-up/issues/73); owner THN4; peer reviewer JeffMerry |

## Purpose

Each feature should first reach its accepted baseline: its required workflow and rules work, errors and loading states are understandable, and the feature passes its agreed checks. That baseline may use straightforward styling and layouts. F-10 reserves a separate finishing pass for making the complete interface feel consistent and polished after the whole product is present, instead of delaying the functional delivery of each feature for visual perfection.

This work does not mean that baseline screens may be broken, unusable, inaccessible by keyboard, or nonresponsive. Feature acceptance still includes its contract-required states and the existing UI specification. F-10 improves presentation and interaction quality beyond that minimum.

## Timing and workflow

Start only after F-01–F-09 have been implemented and integrated. First review all screens together, record prioritized findings, then refine shared styles and screens in bounded changes. Fix functional or contract violations through the owning feature before counting a screen as ready for polish. Finish with a full-product visual, responsive, keyboard, and regression review before the final release.

Suggested sequence:

1. Inventory implemented screens and states against [UI specification](../ui-spec.md); capture screenshots at agreed desktop and mobile widths.
2. Record and prioritize visual inconsistencies and usability friction, grouping shared fixes (type, spacing, colors, controls, focus, feedback) before screen-specific adjustments.
3. Refine layouts and interaction details without changing business rules or API contracts. If a proposed change alters behavior, update the owning feature contract and its tests first.
4. Recheck representative loading, empty, success, validation, authorization, and error states on desktop and mobile; verify keyboard focus and labels.
5. Run the agreed regression suite and record commit, viewports, findings, fixes, remaining limitations, and teammate review.

## Acceptance criteria

- All F-01–F-09 screens in scope are inventoried, with shared visual decisions applied consistently.
- No known feature-contract violation is hidden by styling; functional defects are tracked and resolved under their owning feature.
- Layouts remain usable at the agreed mobile and desktop widths, including long content and empty/error states.
- Keyboard focus, control labels, status feedback, and text readability are reviewed across representative flows.
- Final screenshots and verification results are attached to the issue/PR, and a teammate reviews the integrated result.
- Any scope excluded from the pass and any remaining defect are explicitly recorded; “polished” is not claimed without this evidence.

## Final continuation — Issue #73

The [QA/UAT register](sprint-3/final-qa-uat.md) inventories implemented screens and records verification provenance. Shared focus-visible outlines and reduced-motion support are implemented. The current committed PR candidate passes [CI run #51](https://github.com/JeffMerry/reg-me-up/actions/runs/46690416638): unit 93/93, integration 137/137, browser 112/112, typecheck/build and Docker build. Initial local checks listed below precede the visual work and remain historical. F-10 remains in progress pending final implementation review, remaining UI feedback, and independent human UAT.

## UI refinement backlog — 1 December 2026

ผู้ใช้ให้ภาพหน้า My Events และ My Registrations เพื่อเริ่มเก็บรายละเอียด UI ทั้งระบบ แผนด้านล่างได้รับ [review จาก JeffMerry ใน PR #78](https://github.com/JeffMerry/reg-me-up/pull/78#pullrequestreview-6130947218) แล้ว ทั้งสองหน้า implement ใน working tree แล้ว มีภาพ Chromium จริงและผลตรวจใน [QA/UAT register](sprint-3/final-qa-uat.md) โดยยังรอ review implementation

### Shared visual direction

- คงสีและองค์ประกอบตาม UI specification และหน้าที่มีอยู่: canvas เดิม, card ขาว, เส้นเทา/เงาเดิม, ลิงก์และปุ่มส้ม ปรับระยะ/ลำดับข้อมูลเท่าที่จำเป็นต่อการอ่าน
- ใช้หัวข้อ card ปุ่ม และระยะห่างที่มีอยู่แล้ว ไม่เพิ่ม badge, gradient หรือชุดสีใหม่; ใช้ ticket mark เฉพาะตามคำขอของหน้า My Registrations
- ใช้ข้อความป้ายกำกับเดิมเพื่อแยกข้อมูล และคงสีของลิงก์ ปุ่ม และ focus ตามธีมของแอป
- แสดงสถานะเป็นข้อความธรรมดา กำหนดพื้นที่ไม่ให้ตัดคำกลางคำ และคง focus ที่มองเห็นได้
- ตรวจทั้งข้อมูลสั้น/ยาว รายการว่าง โหลดข้อมูล และอ่านข้อมูลล้มเหลว โดยข้อความแจ้งสถานะต้องสอดคล้องกับข้อมูลจริง

### UI-01 — My Events: readable table and compact actions

ปัญหาจากภาพ: ลิงก์ Action หกรายการต่อแถวกินพื้นที่จนชื่อคอลัมน์ สถานที่ และคำว่า Closed แตกกลางคำ ตารางแน่นและลำดับข้อมูลไม่ชัด

| ส่วน | แผนปรับ |
|---|---|
| Event | เพิ่มพื้นที่ชื่อกิจกรรม ใช้ชื่อเป็นลิงก์ View details และตัดบรรทัดตามคำ |
| Date and time | จัดวันที่กับเวลาเป็นกลุ่มอ่านง่าย แสดงช่วงเริ่ม–จบชัดเจน โดยเฉพาะข้ามวัน ระบุ Thailand time (UTC+7) ครั้งเดียวเหนือรายการ |
| Registered / Seats left | ย่อหัวตารางจาก Registrations / capacity เป็น Registered แสดงค่าเช่น 1 / 10; ใช้ Seats left สำหรับที่นั่งคงเหลือและจัดตัวเลขให้ตรงกัน |
| Status | ใช้ข้อความ Closed, Full หรือ Seats available ตามค่าจริง กำหนดพื้นที่ให้ข้อความอ่านครบโดยไม่แตกกลางคำ และคงรูปแบบข้อความเดิม |
| Action | ใช้ปุ่ม Manage พร้อม chevron หนึ่งปุ่มต่อแถว เปิดเมนู View registrations, Check-in, Attendance report, Edit event และ Manage instructor; View details เข้าจากชื่อกิจกรรม |
| เมนู | แบ่งกลุ่มการดูผู้เข้าร่วม/เช็กอิน/รายงาน กับการแก้ไขกิจกรรม/Instructor ด้วยเส้นคั่น ใช้งานด้วยคีย์บอร์ด ปิดด้วย Escape หรือคลิกภายนอก คืน focus ให้ปุ่มเมื่อปิดด้วย Escape และไม่ถูกขอบตารางตัด |
| Mobile | เปลี่ยนเป็น white card ขอบเทาและเงาอ่อนตาม card เดิม เรียงชื่อ สถานะ วันเวลา สถานที่ จำนวนที่นั่ง และปุ่ม Manage ตามลำดับ เมื่อพื้นที่ไม่พอสำหรับตาราง |

แนวทางเริ่มต้นคือ dropdown บนหน้ารวม โดยตรวจขนาดจอจริงก่อนเลือก breakpoint และคงปลายทางของทุก action ให้เข้าถึงได้เหมือนเดิม

### UI-02 — My Registrations: event cards with clear hierarchy

ปัญหาจากภาพ: card ขนาดใหญ่แต่ทุกบรรทัดมีน้ำหนักใกล้กัน ข้อมูลอ้างอิง UUID เด่นเท่าชื่อกิจกรรม สถานะเป็นข้อความธรรมดา และ View registration ดูเหมือนลิงก์ประกอบ

| ส่วน | แผนปรับ |
|---|---|
| Page header | ใช้หัวข้อ My Registrations แบบเดิมและเว้นระยะจากรายการให้ชัดเจน ไม่เพิ่ม dashboard header |
| Card header | ชื่อกิจกรรมเป็นลิงก์ในตำแหน่งเดิม แสดง Status เป็นข้อความตาม registration จริง และวาง ticket ทางขวาของหัว card |
| Main content | แสดงวันเวลาและสถานที่เป็นบรรทัดแยกโดยใช้รูปแบบข้อความเดิม แสดงช่วงวันที่ข้ามวันครบถ้วน |
| Metadata | จัด Registration reference และ Registered at เป็นข้อมูลรอง แต่แสดงครบและตัดบรรทัดได้โดยไม่ล้นจอ |
| Footer action | คง View registration เป็นลิงก์เดิมและเว้นระยะจากข้อมูลให้อ่านง่าย |
| Surface and spacing | ใช้ card สีขาว ขอบเทาอ่อน เงาอ่อน และระยะห่างสม่ำเสมอตาม card เดิม โดยเพิ่มเฉพาะ ticket mark ตามที่ขอ |
| Empty / loading / error | ใช้รูปแบบ card และระยะห่างเดียวกัน แยกข้อความไม่มีรายการออกจากอ่านข้อมูลไม่สำเร็จ พร้อมทางลองอ่านใหม่ตามพฤติกรรมเดิม |

Active หมายถึงสถานะ registration ไม่ได้แปลว่ากิจกรรมยังเปิดลงทะเบียนหรือยังไม่จบ สีและข้อความต้องไม่ทำให้เข้าใจผิด ไม่เพิ่มยอดรวมที่อ้างว่าเป็นทั้งระบบจากข้อมูลเพียงหน้าปัจจุบัน

### Implementation order and review

1. ปรับ My Events ใน `client/src/EventViews.tsx` และ shared styles: ความกว้างคอลัมน์ วันเวลา status text และ Manage menu พร้อม mobile cards ให้ผู้ใช้ตรวจหน้าตาและการใช้งาน
2. ปรับ My Registrations ใน `client/src/RegistrationViews.tsx` และ shared styles ตามโครง card เดิม พร้อม ticket ทางขวาของหัว card ให้ผู้ใช้ตรวจ แล้วเก็บรายละเอียดต่อจาก feedback
3. ตรวจที่320/390/1440px: ไม่เลื่อนแนวนอน คำสถานะไม่แตก ปุ่มกดสะดวก ชื่อยาว/สถานที่ยาว/UUID ยังอ่านได้ และเมนูไม่ล้น viewport; ตรวจ keyboard เปิด–ปิดเมนูและไปทุก action
4. รัน typecheck/build และ browser selections ที่เกี่ยวข้องกับหน้าที่แก้ ปรับการเข้าถึง action ใน existing browser tests ให้ตรงกับเมนูใหม่ โดยคงการตรวจผลการทำงานเดิม เก็บภาพก่อน–หลังและผลจริงใน QA/UAT register
5. อัปเดตเอกสารและ UI specification ตามหน้าตาที่ผู้ใช้ตรวจแล้ว แบ่ง commit ตามงานแต่ละส่วน F-10 ยังเปิดไว้สำหรับหน้าอื่นที่จะได้รับ feedback ต่อ

สถานะ UI-01: IMPLEMENTED; UI-02: IMPLEMENTED (local working tree). ใช้สี พื้นผิว และรูปแบบ card ที่สอดคล้องกับ UI spec; การเปลี่ยนแปลงมุ่งลดความแน่นและจัดข้อมูลให้อ่านง่าย ไม่เพิ่มธีมใหม่. ใช้ native popover เพื่อแสดงเมนูบน top layer ปิดด้วย Escape/คลิกภายนอก และคืน focus; รองรับ Arrow/Home/End และ Tab เปลี่ยนเป็น cards เมื่อ viewport ต่ำกว่า1280px. My Registrations ยังคงใช้การ์ดทุกขนาดจอพร้อม ticket ด้านขวา; ตาราง Organizer Event Registrations ใช้หัวตารางและเส้นแบ่งแถวตาม My Events. ผล CI เดิมที่ `cb53461` เป็นก่อนแก้ UI; full regression, reviewer ตรวจ implementation และ independent UAT ยังรออยู่

## Boundaries

F-10 covers presentation consistency, spacing and typography, responsive composition, visual hierarchy, control feedback, and accessibility details in the UI. It does not add product capabilities, change authorization or data behavior, replace feature acceptance, or promise a redesign. New behavior remains in the appropriate functional feature.

## Revision history

| Version | Date | Change | Review |
|---|---|---|---|
| 0.1 | 2026-11-12 | Added deferred product-wide UI refinement scope, sequencing, and acceptance criteria | Planning only; issue and teammate review pending |
| 0.2 | 2026-12-01 | Linked Final Issue #73; inventoried screens/states/NFRs after F08 integration; prepared focus/reduced-motion refinements and three-width integrated acceptance | Typecheck/build and test discovery PASS locally; socket-dependent execution and independent UAT pending |
| 0.3 | 2026-12-01 | Added My Events table/actions and My Registrations card refinement backlog from user screenshots; defined visual direction, implementation order and review steps; updated initial automated checkpoint | UI-01/UI-02 planned; implementation and visual review pending |
| 0.4 | 2026-12-01 | Implemented UI-01/UI-02 after PR78 plan review; added production-bundle browser selections and responsive captures; corrected QA candidate/CI identity | Local browser results in QA register; full DB-backed rerun blocked by agent Docker permission; implementation review pending |
| 0.5 | 2026-12-01 | Restored My Registrations to cards with a right-side ticket mark; aligned the separate Organizer Event Registrations table with the My Events table header and row styling | Typecheck/build and F10 browser selections PASS; implementation review pending |
| 0.6 | 2026-12-02 | Recorded implementation commits and current PR CI results; distinguished historical local runs from current candidate evidence | CI 51 PASS; final implementation review and independent UAT pending |

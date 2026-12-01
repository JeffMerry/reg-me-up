# F-10 — cross-feature UI refinement plan

| Item | Value |
|---|---|
| Version / date | 0.3 / 2026-12-01 |
| State | In progress: shared accessibility refinements prepared and initial automated checks passed; My Events and My Registrations visual refinement planned; product-wide polish and human review pending |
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

The [QA/UAT register](sprint-3/final-qa-uat.md) inventories implemented screens and records verification provenance. Shared focus-visible outlines and reduced-motion support are prepared. Initial local checks passed: unit93/93, integration137/137, browser103/103, plus typecheck/build. Those results precede the visual work below. F-10 remains in progress; the complete UI finishing pass and independent human review are pending.

## UI refinement backlog — 1 December 2026

ผู้ใช้ให้ภาพหน้า My Events และ My Registrations เพื่อเริ่มเก็บรายละเอียด UI ทั้งระบบ ทำทีละหน้าให้ผู้ใช้ตรวจ แล้วอัปเดตเอกสารและภาพผลลัพธ์ตามงานที่ทำจริง รายการต่อไปนี้เป็นแผน ยังไม่ได้แก้ UI และยังไม่มีผลตรวจของหน้าตาใหม่

### Shared visual direction

- ใช้สีส้มเดิมเป็นสีหลัก ร่วมกับพื้นหลังโทนอุ่นอ่อน พื้นผิวสีขาว เส้นขอบบาง และเงาเบา ให้ข้อมูลมีลำดับชัดเจน
- กำหนดรูปแบบหัวข้อ ข้อความรอง ปุ่ม badge และระยะห่างให้ใช้ร่วมกันทั้งสองหน้า ชื่อกิจกรรมเด่นกว่าข้อมูลประกอบ
- ใช้ไอคอนขนาดเล็กช่วยแยกวันเวลาและสถานที่ พร้อมข้อความกำกับ ไอคอนตกแต่งไม่เพิ่มเสียงอ่านซ้ำ
- แสดงสถานะด้วยข้อความและสีที่อ่านชัดเจน ห้ามตัดคำสถานะกลางคำ และคง focus ที่มองเห็นได้
- ตรวจทั้งข้อมูลสั้น/ยาว รายการว่าง โหลดข้อมูล และอ่านข้อมูลล้มเหลว โดยข้อความแจ้งสถานะต้องสอดคล้องกับข้อมูลจริง

### UI-01 — My Events: readable table and compact actions

ปัญหาจากภาพ: ลิงก์ Action หกรายการต่อแถวกินพื้นที่จนชื่อคอลัมน์ สถานที่ และคำว่า Closed แตกกลางคำ ตารางแน่นและลำดับข้อมูลไม่ชัด

| ส่วน | แผนปรับ |
|---|---|
| Event | เพิ่มพื้นที่ชื่อกิจกรรม ใช้ชื่อเป็นลิงก์ View details และตัดบรรทัดตามคำ |
| Date and time | จัดวันที่กับเวลาเป็นกลุ่มอ่านง่าย แสดงช่วงเริ่ม–จบชัดเจน โดยเฉพาะข้ามวัน ระบุ Thailand time (UTC+7) ครั้งเดียวเหนือรายการ |
| Registered / Seats left | ย่อหัวตารางจาก Registrations / capacity เป็น Registered แสดงค่าเช่น 1 / 10; ใช้ Seats left สำหรับที่นั่งคงเหลือและจัดตัวเลขให้ตรงกัน |
| Status | ใช้ badge พร้อมข้อความ Closed, Full หรือ Seats available ตามค่าจริง กำหนดพื้นที่ให้ข้อความอ่านครบโดยไม่แตกกลางคำ |
| Action | ใช้ปุ่ม Manage พร้อม chevron หนึ่งปุ่มต่อแถว เปิดเมนู View registrations, Check-in, Attendance report, Edit event และ Manage instructor; View details เข้าจากชื่อกิจกรรม |
| เมนู | แบ่งกลุ่มการดูผู้เข้าร่วม/เช็กอิน/รายงาน กับการแก้ไขกิจกรรม/Instructor ด้วยเส้นคั่น ใช้งานด้วยคีย์บอร์ด ปิดด้วย Escape หรือคลิกภายนอก คืน focus ให้ปุ่มเมื่อปิดด้วย Escape และไม่ถูกขอบตารางตัด |
| Mobile | เปลี่ยนเป็น card ที่เรียงชื่อ สถานะ วันเวลา สถานที่ จำนวนที่นั่ง และปุ่ม Manage ตามลำดับ เมื่อพื้นที่ไม่พอสำหรับตาราง |

แนวทางเริ่มต้นคือ dropdown บนหน้ารวม โดยตรวจขนาดจอจริงก่อนเลือก breakpoint และคงปลายทางของทุก action ให้เข้าถึงได้เหมือนเดิม

### UI-02 — My Registrations: event cards with clear hierarchy

ปัญหาจากภาพ: card ขนาดใหญ่แต่ทุกบรรทัดมีน้ำหนักใกล้กัน ข้อมูลอ้างอิง UUID เด่นเท่าชื่อกิจกรรม สถานะเป็นข้อความธรรมดา และ View registration ดูเหมือนลิงก์ประกอบ

| ส่วน | แผนปรับ |
|---|---|
| Page header | จัดหัวข้อ My Registrations พร้อมคำอธิบายสั้น เช่น View your event registrations and registration details. ใช้ระยะห่างกับรายการให้ชัดเจน |
| Card header | ชื่อกิจกรรมเป็นหัวข้อที่กดดูรายละเอียดได้ พร้อม badge Active / Cancelled ตาม registration จริง วางขวาบนเมื่อพื้นที่พอและขึ้นบรรทัดใหม่บนมือถือ |
| Main content | ทำวันเวลาและสถานที่เป็นข้อมูลหลักพร้อมไอคอน จัดสองส่วนบน desktop และเรียงลงบนมือถือ แสดงช่วงวันที่ข้ามวันครบถ้วน |
| Metadata | ลดน้ำหนัก Registered at และ Registration reference ใช้ตัวอักษรเล็กลงแต่ยังอ่านชัด UUID แสดงครบและตัดบรรทัดได้โดยไม่ล้นจอ |
| Footer action | ทำ View registration เป็นปุ่มสีส้มใน footer ที่มีระยะห่างจากข้อมูล วางขวาบน desktop และกว้างพอกดสะดวกบนมือถือ |
| Surface and spacing | ใช้ card สีขาว มุมโค้ง เส้นขอบบาง เงาเบา และแถบสีส้มเล็กน้อยเพื่อเพิ่มจุดเน้น ลดพื้นที่ว่างที่ไม่ช่วยแบ่งกลุ่มข้อมูล |
| Empty / loading / error | ใช้รูปแบบ card และระยะห่างเดียวกัน แยกข้อความไม่มีรายการออกจากอ่านข้อมูลไม่สำเร็จ พร้อมทางลองอ่านใหม่ตามพฤติกรรมเดิม |

Active หมายถึงสถานะ registration ไม่ได้แปลว่ากิจกรรมยังเปิดลงทะเบียนหรือยังไม่จบ สีและข้อความต้องไม่ทำให้เข้าใจผิด ไม่เพิ่มยอดรวมที่อ้างว่าเป็นทั้งระบบจากข้อมูลเพียงหน้าปัจจุบัน

### Implementation order and review

1. ปรับ My Events ใน `client/src/EventViews.tsx` และ shared styles: ความกว้างคอลัมน์ วันเวลา status badge และ Manage dropdown พร้อม mobile cards ให้ผู้ใช้ตรวจหน้าตาและการใช้งาน
2. ปรับ My Registrations ใน `client/src/RegistrationViews.tsx` และ shared styles ตามโครง card ด้านบน ให้ผู้ใช้ตรวจ แล้วเก็บรายละเอียดต่อจาก feedback
3. ตรวจที่320/390/1440px: ไม่เลื่อนแนวนอน คำสถานะไม่แตก ปุ่มกดสะดวก ชื่อยาว/สถานที่ยาว/UUID ยังอ่านได้ และเมนูไม่ล้น viewport; ตรวจ keyboard เปิด–ปิดเมนูและไปทุก action
4. รัน typecheck/build และ browser selections ที่เกี่ยวข้องกับหน้าที่แก้ ปรับการเข้าถึง action ใน existing browser tests ให้ตรงกับเมนูใหม่ โดยคงการตรวจผลการทำงานเดิม เก็บภาพก่อน–หลังและผลจริงใน QA/UAT register
5. อัปเดตเอกสารและ UI specification ตามหน้าตาที่ผู้ใช้ตรวจแล้ว แบ่ง commit ตามงานแต่ละส่วน F-10 ยังเปิดไว้สำหรับหน้าอื่นที่จะได้รับ feedback ต่อ

สถานะ UI-01: PLANNED; UI-02: PLANNED. ผล automated checks เดิมไม่ใช้ยืนยัน UI ที่ยังไม่ได้ลงมือทำ

## Boundaries

F-10 covers presentation consistency, spacing and typography, responsive composition, visual hierarchy, control feedback, and accessibility details in the UI. It does not add product capabilities, change authorization or data behavior, replace feature acceptance, or promise a redesign. New behavior remains in the appropriate functional feature.

## Revision history

| Version | Date | Change | Review |
|---|---|---|---|
| 0.1 | 2026-11-12 | Added deferred product-wide UI refinement scope, sequencing, and acceptance criteria | Planning only; issue and teammate review pending |
| 0.2 | 2026-12-01 | Linked Final Issue #73; inventoried screens/states/NFRs after F08 integration; prepared focus/reduced-motion refinements and three-width integrated acceptance | Typecheck/build and test discovery PASS locally; socket-dependent execution and independent UAT pending |
| 0.3 | 2026-12-01 | Added My Events table/actions and My Registrations card refinement backlog from user screenshots; defined visual direction, implementation order and review steps; updated initial automated checkpoint | UI-01/UI-02 planned; implementation and visual review pending |

# Final evidence

| ชุด | ไฟล์ / ตำแหน่ง | ใช้ประกอบ |
|---|---|---|
| Independent UAT | [reg-me-up-uat/](reg-me-up-uat/) — แยก UAT-01 ถึง UAT-06 | [ขั้นตอนและผล UAT](../../final/uat-case-pack.md) |
| Automated QA | [automated-qa/](automated-qa/) — ภาพ browser/F10, report และ log | [QA plan/results](../../sprints/sprint-3/final-qa-uat.md) |
| Release pipeline | [image(20261203-033105).png](<image(20261203-033105).png>) | PR81/main614fc2d, run46932263482 |
| Cloud Run revision | [image(20261203-033115).png](<image(20261203-033115).png>) | regmeup-00011-6gs, traffic100% |
| UI detail | [f10-actions-320-detail.png](f10-actions-320-detail.png) | รายละเอียดปุ่มจัดการที่ viewport320px |

[Program evidence](../../final/program-evidence.md) ระบุการนำภาพไปใช้; [handoff](../../final/handoff.md) ระบุข้อมูลและหลักฐานที่ยังต้องเติม. ผล browser QA อัตโนมัติอยู่ใน [automated-qa/](automated-qa/) แยกจากภาพ independent UAT.

Figure/Source URL ในรายงานใช้ตำแหน่งปัจจุบัน. เพิ่มภาพ UAT ในโฟลเดอร์ของเคสนั้น; หลักฐานใหม่เรื่อง API denial ใช้ `access-control/` และก่อน/หลัง redeploy ใช้ `retention/` เมื่อมีไฟล์จริง.

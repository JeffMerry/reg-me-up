# Evidence index

เอกสารอธิบายผลอยู่ใน [Final package](../final/README.md); โฟลเดอร์นี้เก็บภาพและ log ต้นทาง.

| ตำแหน่ง | หลักฐาน | เอกสารอธิบาย |
|---|---|---|
| [final/](final/README.md) | Independent UAT-01–06 และภาพ release/deployment | [UAT results](../final/uat-case-pack.md), [release record](../final/verification.md) |
| [final/automated-qa/](final/automated-qa/) | ภาพ browser QA/F10 และ automated journey ก่อนรอบ independent UAT | [QA plan/results](../sprints/sprint-3/final-qa-uat.md) |
| [sprint-3/](sprint-3/) | ภาพ F07 Check-in ของรอบพัฒนา | [F07 evidence](../sprints/sprint-3/f-07-evidence.md) |
| [f08/](f08/) | RED/GREEN, integration/browser logs และภาพ Report | [F08 evidence](../sprints/sprint-3/f-08-evidence.md) |
| [e2e/](e2e/) | ภาพ browser ของ Feature และ release รอบก่อน | ดูวันที่/รุ่นจากเอกสาร evidence ของ Feature นั้น |
| [lab5/](lab5/), [lab6/](lab6/), [lab7/](lab7/) | หลักฐาน Lab และ UAT/defect รอบก่อน | [Lab documents](../labs/) |

หลักฐาน Final อยู่ใต้ `final/`; ลิงก์ในรายงานและ Google Doc ใช้ตำแหน่งปัจจุบัน. การนำภาพเก่ามาใช้ใน Final ต้องคงวันที่ รุ่น และที่มาของรอบเดิม.

หลักฐานใหม่ของ Final ให้เพิ่มใต้ `final/`: `reg-me-up-uat/UAT-0X/` สำหรับ UAT, `access-control/` สำหรับ API denial และ `retention/` สำหรับก่อน/หลัง restart หรือ redeploy. สองโฟลเดอร์หลังสร้างเมื่อมีไฟล์จริง พร้อมบันทึก actor, เวลา, tested SHA/revision และผลในเอกสารที่เกี่ยวข้อง.

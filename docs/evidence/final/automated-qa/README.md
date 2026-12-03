# Automated QA evidence

| ไฟล์ | ที่มา |
|---|---|
| `f10-*.png` | Chromium render ของ React/CSS จริงกับ mocked API fixtures; [F10 tests](../../../../e2e/f-10.spec.ts) |
| `final-report-*.png` | ภาพ integrated journey บน guarded local database |
| `browser-summary.json` | Historical local browser run: 103 cases PASS; ไม่มี immutable SHA ในรายงานเดิม |
| `unit.log` | Historical local attempt ที่ติด socket EACCES; เก็บผลเดิมรวม failure |

วันที่ รุ่น ผล และข้อจำกัดของแต่ละรอบอยู่ใน [QA register](../../../sprints/sprint-3/final-qa-uat.md). ผล release CI ล่าสุดอยู่ใน [verification](../../../final/verification.md); independent UAT อยู่ใน [reg-me-up-uat/](../reg-me-up-uat/).

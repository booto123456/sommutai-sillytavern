# SommutAI export

This fork adds a **SommutAI (JSON)** choice to the SillyTavern character export menu. It is based on SillyTavern 1.20.1 at `591f1eb`. The existing [AGPL-3.0 license](LICENSE) applies to this fork. The SommutAI web app lives in a separate repository and exchanges files with this fork.

## ส่งการ์ดไป SommutAI

1. เปิด SillyTavern ตามวิธีติดตั้งใน [README](README.md) แล้วเลือกตัวละครในหน้า Character Management
2. กด Export and Download แล้วเลือก **SommutAI (JSON)** จะได้ไฟล์ลงท้ายด้วย `.sommutai.json`
3. เปิดสตูดิโอใน SommutAI เลือก **นำเข้าการ์ด** แล้วเลือกไฟล์ที่ได้
4. ตรวจชื่อ คำโปรย ฉากเปิด รายละเอียดโลก และสิทธิ์เผยแพร่ก่อนบันทึก หากต้องการเอาภาพปกไปด้วย ให้ใช้ตัวเลือกส่งออก PNG เดิมของ SillyTavern แล้วนำเข้าไฟล์นั้นแทน

The JSON file is a portable V2 character card. It carries the authored name, description, personality, scenario, greetings (first message only), example dialogue, tags, author, character version and active keyword lore. The conversion excludes extra system and post-history instructions, creator notes, extensions, alternate greetings, disabled entries, constant lore and regular-expression lore. Check text for personal information before sharing.

The export reuses SillyTavern's normal save and JSON export. It does not contact SommutAI, OpenRouter or any remote inference provider. No chat records, connection settings or user account data are added by the converter.

## Verification

Run `npm ci` and `npm ci --prefix tests`. Run `npm run lint`, `npm run lint --prefix tests` and `npm run test:unit --prefix tests`. For a browser test use a fresh temporary server with its own data directory. See [the test guide](.agents/skills/st-testing/SKILL.md). From `tests`, set `ST_BASE_URL` to that local server, then run `npx playwright test frontend/SommutAI.e2e.js --workers=1`. The test creates a temporary character, downloads the card, checks its contents and deletes the test character.

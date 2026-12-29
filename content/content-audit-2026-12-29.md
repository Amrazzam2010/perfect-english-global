# Perfect English — Content Audit (recount from live app data, 29 Dec 2026)

Recounted in a headless browser from the built app's own data structures —
not from screenshots or earlier claims. Discrepancies are flagged honestly.

## Recount vs earlier claims
| Area | Recounted now | Note |
|---|---|---|
| Sections (PAGES) | 37 | includes new AI Policy & Testing |
| Vocabulary ALL_WORDS | 2,570 entries / 2,568 unique | A1 530 · A2 521 · B1 364 · B2 386 · C1 648 · C2 121 — C2 weak, C1 inflated vs B1 |
| Conversation topics | 306 | matches |
| Shadowing | 600 (100 × A1–C2) | per CONTENT_COUNTS; hosted audio coverage to re-verify per line |
| Placement bank | 206 | adaptive set 24 |
| Grammar lessons | 60 (10/level) | matches |
| Reading stories | 40 | tagged A1–A2:10, A2–B1:10, B1–B2:11, B2–C1:9 — **no C2 stories; ranges not single levels** |
| Writing tasks | 128 | |
| Speaking prompts | 240 | per CONTENT_COUNTS |
| Tongue twisters | 500 | |
| STEP items | 356 | Structure 190 · Reading 126 · Listening 40 (grew beyond original 220) |
| IELTS mocks | 3 mock objects in data | earlier "10 mocks" claim needs correction/rebuild — variants generated from 3 bases |
| Interview questions | 120 | per CONTENT_COUNTS |
| Pronunciation drills | 12 sounds | |
| Badges | 12 | XP/streak/games/lightning/match/story/quests/correct |

## Audit actions per area
- **Vocabulary:** rebalance C2 (121 → target ≥400), review C1 inflation, frequency-band tagging, dedupe 2 entries.
- **Speaking/Shadowing:** verify hosted-audio coverage line by line; mark device-voice fallbacks in metadata.
- **Placement:** item difficulty/discrimination from response data; cut scores via benchmark + standard setting — never average % to CEFR.
- **Grammar:** each lesson outcome + assessment task linked; error-tag mapping to Grammar Tutor categories.
- **Reading:** single-level tagging, add C2 stories, comprehension questions from text only (done for dialogues).
- **IELTS/STEP:** correct mock count claim; original items labelled training simulation, not official papers.
- **XP/Badges:** keep motivational only — never evidence of CEFR level.

## Metadata schema for every item (migration to organised DB, no loss)
`id · CEFR level · skill · learning outcome (can-do) · difficulty (target + empirical) · answer key · explanation · audio/media refs · review status (draft/reviewed/calibrated) · version · source · error tags`
Migration is additive tagging; no section or question is deleted.

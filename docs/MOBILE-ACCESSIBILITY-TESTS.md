# Mobile & accessibility test matrix

Targets: iPhone Safari, Android Chrome, narrow 320–390px, desktop keyboard.
Checks: no horizontal overflow; tap targets ≥44px; visible focus; full keyboard completion of lesson + placement; screen-reader labels/roles/alerts for missing questions and feedback; contrast navy/teal/gold on white; error and loading states; RTL Arabic / LTR English switching preserves answers; mixed Arabic-English text readable; zoom 200%.
Reference: WCAG 2.2 — no conformance claim before full audit with assistive technology.
Automated now: source tests for labels, missing-question guard, lesson gating. Manual device/AT pass still required before launch claim.

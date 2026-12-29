# Day 7 — iPhone QA Checklist (iPhone 15 Pro Max, Safari)

- [ ] Open published Pages URL in Safari (not in-app preview); page loads, no blank screen.
- [ ] No horizontal overflow/scroll at portrait; header, nav, cards fit width.
- [ ] Tap every nav button (Home/Learn/Assess/Progress): route changes, no dead/fake buttons.
- [ ] Language toggle Arabic ⇄ English: dir flips RTL/LTR, layout intact.
- [ ] Start button adds XP; reload page: lang/route/XP persist (localStorage).
- [ ] Audio: hosted audio in current app still plays (reference app unchanged).
- [ ] Links open correctly; text readable without zoom; tap targets ≥44px.
- [ ] Console: no JS errors (Safari Web Inspector if available).
- [ ] Weak connection: shell loads from cache/static files; error state is readable.

Record: date, iOS version, URL, pass/fail per item, screenshots of any failure.

# PongFall: accessibility audit (2026-12-23)

Against LOK_ACCESSIBILITY_BASELINE. First pass, headless browser only. Do not claim a feature that is not Pass.

| Item | Result |
|---|---|
| Keyboard reaches every control | Pass for main menu |
| Controller reaches menus and play | Pass for menu move, paddle input and pause, simulated pad only |
| Screen reader hears what happens | Unknown (score announced, not heard on a reader) |
| Text contrast 4.5 to 1 | Pass for page text on the main menu (measured 2026-12-23, headless browser at 390x760, first screens only) |
| Touch targets 44px | Pass at the 24px minimum on the main menu; 44px not met for footer links |
| No flashing above 3 per second | Pass on a classic mode sample; other modes not sampled |
| Photosensitivity notice | Pass |
| Reduced motion respected | Unknown |
| Separate volumes | Unknown |
| Settings saved | Unknown |
| Translated | Not applicable yet: the app ships English only |
| Pinch zoom allowed | Pass on menus (checked 2026-12-23 in a headless browser, not on a real phone); play is locked unless the player turns zoom on in settings or is already zoomed |

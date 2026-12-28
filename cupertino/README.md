# Cupertino

A macOS Tahoe Apple Mail-like theme and window arrangement for Bulwark Mail in light and dark modes. This theme is not made by or affiliated with Apple.

## What it changes

- **Layout (Bulwark 1.26+):** three-column split with no tab bar, unified icon-only top toolbar, regular message list with circular sender avatars and previews, smart dates, sidebar with unread counts only, and separate compose windows. Every setting can still be changed in Settings and reverts when you switch themes.
- **Look:** floating rounded Liquid Glass sidebar with uniform system blue mailbox icons, floating capsule toolbar buttons and pill search bar, 8px blue unread dots, rounded blue selected message pills with white text, native system sans typography and floating rounded menus.
- Older Bulwark versions install the same package as a colour theme.

## Palette and adjustments

Colours follow macOS system colour roles (light and dark graphite grounds with system blue accents). Readability adjustments made so every state clears WCAG AA (4.5:1 text, 3:1 controls):

- Light primary and selection blue uses `#0066dc` (Apple's accessible increased-contrast blue family) instead of `#007aff` (4.0:1 on white), while the 8px unread dot keeps `#007aff` (3.99:1, above the 3:1 non-text threshold).
- Dark primary uses `#4da3ff` for text and buttons (6.5:1 on `#1d1d1f`), while the selected row pill uses `#0a5dc2` with `#ffffff` text (5.8:1).
- Light and dark status colours (`destructive`, `success`, `warning`) are adjusted slightly for 4.5:1 text and badge contrast.

## Install

```bash
cd cupertino
zip -r ../cupertino.zip manifest.json theme.css skin.css
```

Upload `cupertino.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0.

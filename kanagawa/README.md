# Kanagawa

Sumi ink and wave blue from Kanagawa Wave in dark mode, paired with warm Lotus wash-paper in light mode. Not affiliated with Kanagawa.

## Palette and adjustments

Colours come from [rebelot/kanagawa.nvim](https://github.com/rebelot/kanagawa.nvim) (MIT licence). Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Lotus light muted text uses `#565668` and primary uses `#3a5a8c` (deepened from `lotusTeal2` `#6693bf`) so text and links exceed 4.5:1 on `#f2ecbc`.
- Wave dark muted text uses `#b0ab97` so timestamps and hints clear 4.5:1 inside `waveBlue1` (`#223249`) selections.
- Light red, green and warning hues are darkened slightly from the raw Lotus syntax tokens for 4.5:1 legibility.

## Install

```bash
cd kanagawa
zip -r ../kanagawa.zip manifest.json theme.css skin.css
```

Upload `kanagawa.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0.

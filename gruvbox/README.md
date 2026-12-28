# Gruvbox

A warm retro theme for Bulwark Mail built from the Gruvbox Medium palette in both light and dark modes, with slightly tighter corners to match its vintage character. This theme is not made by or affiliated with the Gruvbox project.

## Palette and adjustments

Colours come from [morhetz/gruvbox](https://github.com/morhetz/gruvbox) (MIT licence):

- **Light (Gruvbox Light Medium):** `#fbf1c7` (`light0`) main surface, `#f9f5d7` (`light0_hard`) cards and popovers, `#f2e5bc` (`light0_soft`) sidebar, `#ebdbb2` (`light1`) muted, `#3c3836` (`dark1`) text, `#af3a03` orange accent, `#9d0006` red and `#076678` blue.
- **Dark (Gruvbox Dark Medium):** `#282828` (`dark0`) main surface, `#1d2021` (`dark0_hard`) sidebar, `#32302f` (`dark0_soft`) cards and popovers, `#ebdbb2` (`light1`) text, `#fe8019` bright orange accent, `#b8bb26` green, `#fabd2f` yellow and `#83a598` blue.

Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Light muted text uses `#5d534c` (slightly darker than `dark3` `#665c54`) so timestamps stay above 4.5:1 inside muted and selected rows.
- Light success (`#3a6d4e`) and warning (`#8f5b00`) are deepened from `#427b58` and `#b57614` for 4.5:1 text and badge contrast.
- Dark muted text uses `#c5b699` (between `light3` `#bdae93` and `light2` `#d5c4a1`) so secondary text stays readable on hover and selection.
- Dark destructive uses `#fb6350` (slightly lighter than `#fb4934`, 4.29:1) to clear 4.5:1 on `#282828`.

## Install

```bash
cd gruvbox
zip -r ../gruvbox.zip manifest.json theme.css skin.css
```

Upload `gruvbox.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0. The Gruvbox colour palette is published by Pavel Pertsev under the MIT licence.

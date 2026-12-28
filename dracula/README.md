# Dracula

A Bulwark Mail theme built from the Dracula Classic palette in dark mode and its official Alucard companion palette in light mode. This theme is not made by or affiliated with Dracula Theme.

## Palette and adjustments

Colours come from the official [Dracula specification](https://spec.draculatheme.com/) (MIT licence):

- **Dark (Dracula Classic):** `#282a36` main surface, `#21222c` sidebar, `#343746` muted, `#44475a` selection, `#f8f8f2` text, `#bd93f9` purple accent, `#50fa7b` green, `#ffb86c` orange and `#8be9fd` cyan.
- **Light (Alucard):** `#fffbeb` main surface, `#1f1f1f` text, `#644ac9` purple accent, `#cb3a2a` red, `#14710a` green, `#a34d14` orange and `#036a96` cyan.

Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Dark muted text uses `#b0b7d7` instead of `#6272a4` (3.03:1 on `#282a36`, 1.94:1 on `#44475a`).
- Dark destructive uses `#ff6e6e` instead of `#ff5555` so error labels clear 4.5:1 across dark surfaces.
- Light muted text uses `#59543e` instead of `#6c664b` so secondary text stays above 4.5:1 on muted and selected rows.
- Light selection softens `#cfcfde` to `#dcd9ea` so muted timestamps and previews remain readable inside selected rows.

## Install

```bash
cd dracula
zip -r ../dracula.zip manifest.json theme.css skin.css
```

Upload `dracula.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0. The Dracula and Alucard colour palettes are published by Dracula Theme under the MIT licence.

The icon is the Dracula logo, published under the MIT licence at https://github.com/dracula/visual-studio-code.

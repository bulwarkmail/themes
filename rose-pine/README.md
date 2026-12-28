# Rosé Pine

A calm theme for Bulwark Mail built from the Rosé Pine Dawn palette in light mode and the Rosé Pine Main palette in dark mode. This theme is not made by or affiliated with Rosé Pine.

## Palette and adjustments

Colours come from [rosepinetheme.com](https://rosepinetheme.com/) (MIT licence):

- **Light (Dawn):** `#faf4ed` (`base`) main surface, `#fffaf3` (`surface`) cards and popovers, `#f2e9e1` (`overlay`) sidebar, `#f4ede8` (`highlight_low`) muted, `#dfdad9` (`highlight_med`) borders, `#464261` ink and `#286983` (`pine`) info/links.
- **Dark (Main):** `#191724` (`base`) main surface, `#1f1d2e` (`surface`) sidebar and cards, `#26233a` (`overlay`) popovers and muted, `#e0def4` (`text`), `#ebbcba` (`rose`) primary accent, `#eb6f92` (`love`), `#f6c177` (`gold`), `#9ccfd8` (`foam`) and `#c4a7e7` (`iris`).

Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Dawn primary uses `#9e4456` (deepened from Dawn `rose` `#d7827e`, 2.6:1 on `#faf4ed`) so buttons, focus rings and unread markers stay rosy while clearing 4.5:1.
- Dawn destructive (`#a33b55`), success (`#2c716f`) and warning (`#915808`) are deepened from `love`, `foam` and `gold` for 4.5:1 contrast.
- Dawn muted text uses `#605c7a` instead of `#797593` (4.02:1), and Main muted text uses `#a6a2c2` instead of `#908caa` so secondary text stays above 4.5:1 on hover and selection surfaces.

## Install

```bash
cd rose-pine
zip -r ../rose-pine.zip manifest.json theme.css skin.css
```

Upload `rose-pine.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0. The Rosé Pine colour palette is published under the MIT licence.

The icon is the Rosé Pine logo, published under the MIT licence at https://github.com/rose-pine/rose-pine-theme.

# Everforest

A soft, low-strain theme for Bulwark Mail built from the Everforest Medium palette in light and dark modes. This theme is not made by or affiliated with Everforest.

## Palette and adjustments

Colours come from [sainnhe/everforest](https://github.com/sainnhe/everforest) (MIT licence):

- **Light (Light Medium):** `#fdf6e3` (`bg0`) main surface, `#fffbef` (Light Hard `bg0`) cards and popovers, `#efebd4` (`bg_dim`) sidebar, `#f4f0d9` (`bg1`) muted, `#e5e0c8` (`bg3`) hover and `#d6d1b8` borders.
- **Dark (Dark Medium):** `#2d353b` (`bg0`) main surface, `#232a2e` (`bg_dim`) sidebar, `#343f44` (`bg1`) cards and muted, `#475258` (`bg3`) borders, `#d3c6aa` (`fg`) text, `#a7c080` green accent, `#83c092` aqua, `#7fbbb3` blue, `#dbbc7f` yellow and `#e67e80` red.

Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Light ink uses `#3f4b51` (deepened from `#5c6a72`, 5.1:1) for stronger body text legibility, while `#536065` serves muted text above 4.5:1 on every surface.
- Light primary (`#277254`), destructive (`#c03431`), success (`#4d690c`), warning (`#995308`) and info (`#266b91`) are deepened from Everforest's light syntax accents (`#35a77c`, `#f85552`, `#8da101`, `#f57d26`, `#3a94c5`) so buttons and status labels clear 4.5:1 on warm paper.
- Dark muted text uses `#bcc5b1` (lightened from `grey2` `#9da9a0`) so timestamps stay above 4.5:1 on hover and moss selection rows.

## Install

```bash
cd everforest
zip -r ../everforest.zip manifest.json theme.css skin.css
```

Upload `everforest.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0. The Everforest colour palette is published by Sainnhe Park under the MIT licence.

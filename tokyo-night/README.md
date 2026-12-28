# Tokyo Night

A Bulwark Mail theme built from the Tokyo Night palette in dark mode and a cool silver-slate Day variant in light mode. This theme is not made by or affiliated with the Tokyo Night project.

## Palette and adjustments

Colours come from [enkia/tokyo-night-vscode-theme](https://github.com/enkia/tokyo-night-vscode-theme) and [folke/tokyonight.nvim](https://github.com/folke/tokyonight.nvim) (both MIT licence):

- **Dark (Night):** `#1a1b26` (`bg`) main surface, `#16161e` (`bg_dark`) sidebar, `#1f2335` cards, `#24283b` (`storm`) popovers and muted, `#283457` (`bg_visual`) selection, `#c0caf5` text, `#7aa2f7` blue accent, `#f7768e` red, `#9ece6a` green, `#e0af68` yellow and `#7dcfff` cyan.
- **Light (Day):** `#e1e2e7` sidebar, `#343b58` ink, `#34548a` blue accent, `#485e30` green, `#8f5e15` yellow and `#0f4b6e` cyan.

Readability adjustments made so all text reaches at least 4.5:1 and controls reach at least 3:1:

- Light mode lifts the reading and list surface from `#e1e2e7` to `#f2f3f7` (keeping `#e1e2e7` for the sidebar) so long messages read cleanly in daylight.
- Light destructive uses `#b0294a` (between Enkia `#8c4351` and Folke `#f52a65`) for clear error recognition at 5.7:1.
- Light muted text (`#505878`) and dark muted text (`#9ca7d4`) are adjusted from the raw comment colours so secondary labels stay above 4.5:1 across muted, hover and selected rows.

## Install

```bash
cd tokyo-night
zip -r ../tokyo-night.zip manifest.json theme.css skin.css
```

Upload `tokyo-night.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0. The Tokyo Night palettes are published under the MIT licence.

The icon is the Tokyo Night logo, published under the MIT licence at https://github.com/enkia/tokyo-night-vscode-theme.

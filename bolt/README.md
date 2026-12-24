# Bolt

Gives Bulwark Mail the arrangement, sizes and colours of the
[Thunderbird](https://www.thunderbird.net/) desktop program, in light and dark.
Not affiliated with or endorsed by Mozilla.

## What it changes

With Bulwark 1.26 or newer the theme also arranges the window. You can change
every part of it yourself, and your own settings come back when you pick
another theme.

- Tabs, with the search and the app menu in a bar above them and a status bar
  below. The tabs hide while Mail is the only one.
- Get messages and New message above the folders, and each account as a row
  with its folders under it.
- The message list as cards or as a table (the display menu above the list),
  with a quick filter.
- The message's buttons in its header, its attachments in a bar below it.
- A click reads, a double click opens a tab. New messages open in a window of
  their own.
- Thunderbird's keys. Press `?` in Bulwark to see them.
- The density setting picks between Thunderbird's three: Compact is Compact,
  Regular is Default, Comfortable is Relaxed.

Bulwark's icons, sender pictures and corners stay as they are, and so do the
margins around a message's text. The frame is Bulwark's own too: the app rail,
the top bar and the tabs share one ground, and the search stands over the
message list. Calendar, tasks, contacts, files, settings, panels and dialogs use
the same text sizes, buttons and fields as the mail.

Older versions of Bulwark take the same package as a colour theme.

## Files

| File | What is in it |
| --- | --- |
| `manifest.json` | The colours for light and dark, the text size, and the `layout` block that arranges the window |
| `skin.css` | Sizes, spacing and lines of the parts |
| `theme.css` | The same colours for the directory and for Bulwark's oldest versions |
| `CHANGELOG.md` | What changed in each version, shown to admins before they update |

`skin.css` uses only the `data-` hooks Bulwark lists for themes. After a change,
check it against a checkout of the webmail:

```bash
node check-hooks.mjs ../webmail
```

## Install

```bash
cd bolt
zip -r ../bolt.zip manifest.json theme.css skin.css
```

Upload `bolt.zip` under **Admin → Themes**.

## Colours

The values come from Thunderbird's published
[colour tokens](https://github.com/thunderbird/thunderbird-desktop/blob/main/mail/themes/shared/mail/colors.css)
(MPL-2.0), adapted to Bulwark's. The theme has the same AGPL-3.0 licence as the
rest of this repository. Thunderbird is a trademark of the Mozilla Foundation.

# Slate

Cool greys with rounded panes on a darker frame, in light and dark. The sender
leads each row of the list, folder icons keep their colours, and hovering
responds at once.

Made by [l4kr](https://github.com/l4kr), first proposed for the webmail itself in
[bulwarkmail/webmail#2333](https://github.com/bulwarkmail/webmail/pull/2333).

## What it changes

- The panes sit on a darker frame from tablet width up. With tabs or in the Full
  width layout only the colours and the rows change.
- Rows are apart by space instead of lines, with the sender in the text colour
  and the subject a step quieter once a message is read.
- Folders and the gaps between sections follow the density setting.
- The text is set in Hanken Grotesk, which Bulwark already carries. A font picked in
  the accessibility settings still wins.

## Install

```bash
cd slate
zip -r ../slate.zip manifest.json theme.css skin.css
```

Upload `slate.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0.

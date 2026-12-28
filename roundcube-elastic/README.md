# Roundcube Elastic

Looks and arranges the window like Roundcube's Elastic skin: a dark task menu, one header bar with labelled buttons and a compact list. Not affiliated with Roundcube.

Up to Bulwark 1.26 this theme came with the webmail. If you had picked it there, it
comes back once your administrator installs this package.

## Colours

The colours and proportions follow Roundcube 1.7's [Elastic skin](https://github.com/roundcube/roundcubemail/tree/release-1.7/skins/elastic) (CC BY-SA 3.0). Where an Elastic colour falls below WCAG AA contrast (light-mode cyan primary/links/rings/unread marks, light-mode status colours, light-mode muted text and input borders, and dark-mode muted text on selected rows), the nearest passing shade in the same hue is used.

## Install

```bash
cd roundcube-elastic
zip -r ../roundcube-elastic.zip manifest.json theme.css skin.css
```

Upload `roundcube-elastic.zip` under **Admin → Themes**.

## Licence

This theme package is released under AGPL-3.0.

The icon is the Roundcube logo, drawn by [Simple Icons](https://simpleicons.org).

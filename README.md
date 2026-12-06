# BioLernen1bk2w2

Installierbare Bio-Lernapp (PWA) mit 43 kurzen Missionen aus Zellbiologie und Proteinbiosynthese. Der Lernfortschritt wird derzeit lokal im Browser gespeichert.

## Lokal starten

```sh
python3 -m http.server 8765 --directory dist
```

## Auf iPhone und iPad installieren

Die veröffentlichte HTTPS-Seite in Safari öffnen. Dann **Teilen** → **Zum Home-Bildschirm** wählen. Die App startet anschließend über ihr Symbol und funktioniert nach dem ersten Laden auch offline.

## Hosting

GitHub Pages veröffentlicht `dist/` über `.github/workflows/pages.yml`.

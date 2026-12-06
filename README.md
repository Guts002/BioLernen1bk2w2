# BioLernen1bk2w2

Installierbare Bio-Lernapp (PWA) mit 43 kurzen Missionen aus Zellbiologie und Proteinbiosynthese. Jede Mission erklärt zuerst eine Idee, zeigt ein gelöstes Beispiel und lässt dich danach üben. Der Lernfortschritt wird derzeit lokal im Browser gespeichert.

## Lokal starten

```sh
python3 -m http.server 8765 --directory dist
```

## Auf iPhone und iPad installieren

Die veröffentlichte HTTPS-Seite in Safari öffnen. Dann **Teilen** → **Zum Home-Bildschirm** wählen. Die App startet anschließend über ihr Symbol und funktioniert nach dem ersten Laden auch offline.

## Hosting

GitHub Pages veröffentlicht den Root des Branches `gh-pages`. `.github/workflows/ci.yml` prüft Änderungen auf `main`; für eine Veröffentlichung nach Änderungen an `dist/`:

```sh
npm run check && npm test && npm run build
git add . && git commit -m "Update Bio Lernen" && git push
git subtree push --prefix=dist origin gh-pages
```

## Geräteübergreifender Fortschritt mit Supabase

Die App enthält bereits die E-Mail-Anmeldung und die Synchronisierung. Bis ein Supabase-Projekt verbunden ist, bleibt der Fortschritt lokal im Browser. Nach Einrichtung des Projekts:

1. `supabase/schema.sql` im Projekt anwenden. Die Tabelle ist durch Row Level Security auf den angemeldeten Nutzer begrenzt.
2. In Supabase Auth als Site URL `https://guts002.github.io/BioLernen1bk2w2/` setzen und dieselbe URL als Redirect URL erlauben.
3. `dist/supabase-config.json` mit der Projekt-URL und dem **Publishable Key** füllen. Keine Secret- oder Service-Role-Keys in diese öffentliche Datei schreiben.
4. Committen und pushen. Das GitHub-Pages-Workflow veröffentlicht die aktualisierte App.

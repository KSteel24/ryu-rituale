# Ryus Rituale (PWA)

Statisch, ohne Tracker, ohne externe Anfragen (Schriften lokal). Daten liegen nur im Browser (localStorage).

## Kostenlos hosten (GitHub Pages)
1. Neues öffentliches Repo anlegen, alle Dateien dieses Ordners ins Hauptverzeichnis hochladen.
2. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
3. Nach ca. 1 Minute: `https://<name>.github.io/<repo>/` öffnen.

## Auf dem iPhone installieren
Safari → Link öffnen → Teilen → "Zum Home-Bildschirm". Danach läuft die App offline im Vollbild.

## Update veröffentlichen
In `sw.js` die Zeile `const V='ryu-v1'` hochzählen (v2, v3 …), sonst bleibt die alte Version im Cache.

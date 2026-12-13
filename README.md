# Boulder Tracker — Home Assistant App

Ein Boulder-Tagebuch als Home-Assistant-App: Boulder mit Foto und Schwierigkeit
erfassen, Hallen-Lagepläne mit Pins markieren, Sessions starten und Versuche
mit Timer und Ergebnis speichern.

## Installation

1. Das GitHub-Repository muss öffentlich erreichbar sein, damit Home Assistant
   es als App-Repository abrufen kann.
2. In Home Assistant **Einstellungen → Apps → App-Store** öffnen.
3. Oben rechts **⋮ → Repositories** wählen und
   `https://github.com/maxbell220o/boulder-tracker` hinzufügen.
4. Im App-Store **Boulder Tracker** auswählen, installieren und starten.
5. Die App über die Seitenleiste öffnen.

Home Assistant baut das App-Image beim Installieren auf dem Gerät. Der erste
Build kann einige Minuten dauern; der Projektordner muss nicht manuell nach
Home Assistant kopiert werden.

## Funktionen

- Sessions starten, fortsetzen und später ansehen.
- Boulder mit Foto, Schwierigkeit, Hallenbereich, Felsname oder Koordinaten
  speichern.
- Hallen mit Lageplan anlegen und Boulder durch Tippen auf dem Plan markieren.
- Boulder auch während einer aktiven Session hinzufügen und auf Wunsch direkt
  den ersten Versuch starten.
- Abgebaute Boulder archivieren, auf dem Hallenplan anzeigen und bei Bedarf
  wieder aktivieren; frühere Versuche bleiben erhalten.
- Boulder aus der Liste oder vom Lageplan auswählen, die Kletterzeit messen und
  den Versuch als geschafft oder nicht geschafft erfassen.
- Daten und Bilder werden pro angemeldetem Home-Assistant-Benutzer getrennt im
  persistenten App-Datenverzeichnis gespeichert.

Die App ist nur über Home Assistant Ingress erreichbar und akzeptiert
Anfragen ausschließlich vom Supervisor. Sie benötigt keinen Zugriff auf die
Home-Assistant-REST-API und veröffentlicht keinen zusätzlichen Netzwerk-Port.

## Updates

Änderungen werden nach GitHub gepusht. Für eine neue App-Version die
`version` in `bouldertracker/config.yaml` erhöhen. Danach im Home-Assistant
App-Store über **⋮ → Nach Updates suchen** die neue Version laden.

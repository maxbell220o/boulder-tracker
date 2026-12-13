# Boulder Tracker for Home Assistant

Ein persönliches Boulder-Tagebuch als Home-Assistant-Seitenleiste: Boulder mit Foto, Schwierigkeit und Ort erfassen, Hallen-Lagepläne mit Pins versehen, Sessions starten und Versuche mit Timer und Ergebnis speichern. Die Daten werden getrennt nach Home-Assistant-Benutzer lokal auf dem Server gespeichert.

## Installation

1. Kopiere `custom_components\boulder_tracker` in den Konfigurationsordner von Home Assistant. In Home Assistant OS lautet der Zielpfad üblicherweise `/config/custom_components/boulder_tracker`.
2. Starte Home Assistant neu.
3. Öffne **Einstellungen → Geräte & Dienste → Integration hinzufügen**, suche nach **Boulder Tracker** und füge ihn hinzu.
4. Öffne **Boulder Tracker** in der Seitenleiste.

Dieses GitHub-Repository ist privat. Lade es bei GitHub angemeldet als ZIP herunter und kopiere den Integrationsordner wie oben beschrieben nach Home Assistant. HACS ist nur eine Alternative, wenn das Repository öffentlich erreichbar und HACS installiert ist.

## Verwendung

- **Neue Session** startet ein persönliches Klettertraining. Wähle einen Boulder aus der Sammlung oder lege direkt einen neuen an.
- **Boulder** speichert Foto, Schwierigkeit und Hallen- oder Outdoor-Ort. Für Outdoor-Boulder sind Bereich, Adresse und Koordinaten möglich.
- **Hallen** speichert Hallenname, Adresse und Lageplan. Beim Anlegen eines Hallenboulders kann die Position durch Tippen auf den Plan markiert werden.
- **Versuch starten** beginnt den Timer. Mit **Stopp** wird die Zeit festgehalten und anschließend erfasst, ob der Boulder geschafft wurde.
- Alle Daten gehören dem aktuell angemeldeten Home-Assistant-Benutzer. Fotos und Lagepläne werden im Home-Assistant-Speicher abgelegt und vor dem Speichern verkleinert.

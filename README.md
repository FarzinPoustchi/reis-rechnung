# Reis-Rechnung

Eine Web-App zur Erstellung von Rechnungen für verschiedene Packungen Reis.

## Features

- **Automatisches Datum**: Das heutige Datum wird automatisch eingetragen
- **Automatische Rechnungsnummer**: Fortlaufende Nummerierung, wird automatisch um 1 erhöht
- **Kundenfelder**: Freie Eingabe für Name und Anschrift des Kunden
- **Reis-Positionen**: Verschiedene Reissorten und Packungsgrößen mit Vorlagen
- **Rabattfeld**: Prozentualer Rabatt auf den Gesamtbetrag
- **Rechnungssteller-Daten**: Eigene Bankverbindung, Adresse und USt-IdNr.
- **Druckvorschau**: Professionelle Rechnungsvorschau mit Druckfunktion (PDF)

## Tech Stack

- React 19 + TypeScript
- Vite
- localStorage für Datenpersistenz

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Nutzung

1. Klicke auf "Meine Daten bearbeiten", um deine Firmendaten, Bankverbindung und USt-IdNr. einzutragen (wird gespeichert)
2. Fülle die Kundeninformationen aus
3. Wähle Reissorten aus den Vorlagen oder trage sie manuell ein
4. Setze Mengen und Einzelpreise
5. Optional: Rabatt eingeben
6. Klicke auf "Vorschau / Drucken" für die fertige Rechnung
7. Drucke die Rechnung oder speichere sie als PDF

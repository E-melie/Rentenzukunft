# Rentenzukunft

Aufklärungsseite zur Rente für junge Menschen – ein Projekt von Emelie, Frieda, Nele und Sarah (Sowi-Zusatzkurs Q2) für econo=me 2026/27 „Rente gut, alles gut?“.

Live: https://e-melie.github.io/Rentenzukunft/

Reines HTML/CSS/JavaScript ohne Build-Schritt, läuft direkt auf GitHub Pages. Schriften sind lokal eingebunden, die Seite lädt also nichts von Google oder anderen Servern nach.

## Inhalte bearbeiten

Alle Inhalte stehen in `data/`. Für Änderungen musst du nur diese Dateien anfassen:

| Datei | Inhalt |
|---|---|
| `data/umfrage.js` | Umfrage-Rohdaten, eine Zeile pro befragter Person. Diagramme und Prozentwerte rechnen sich automatisch neu. |
| `data/umfrage.csv` | Dieselben Daten zum Herunterladen (bei Änderungen bitte mitpflegen). |
| `data/zeitstrahl.js` | Stationen des Zeitstrahls. |
| `data/dossiers.js` | Die vier Fachdossiers (Kurzfassung, Fakten, Positionen, Urteil). Die Original-PDFs liegen in `dossiers/`. |
| `data/interview.js` | Das Interview mit dem Vermögensberater (Fragen und Antworten als Absätze). |
| `data/inhalte.js` | Kennzahlen, Demografie, FAQ, Quiz und Quellen. |

### Interview eintragen

```js
window.INTERVIEW = {
  gast: "Name",
  rolle: "Rolle, z. B. Rentenberaterin bei der DRV",
  datum: "Dezember 2026",
  intro: "Kurzer Einleitungssatz.",
  fragen: [
    { frage: "Erste Frage?", antwort: "Antwort." },
    { frage: "Zweite Frage?", antwort: "Antwort." }
  ]
};
```

## Lokal ansehen

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Veröffentlichen mit GitHub Pages

Repository → Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.

## Lizenzen

Schriften: Cormorant Garamond und Figtree, beide unter der SIL Open Font License 1.1 (siehe `fonts/`).

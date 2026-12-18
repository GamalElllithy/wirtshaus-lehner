# Wirtshaus Lehner

Konzept-Website für ein oberbayerisches Wirtshaus in Bad Tölz, gebaut als Arbeitsprobe für den deutschen Markt: deutschsprachige Inhalte, Speisekarte mit Allergen­kennzeichnung nach LMIV, Öffnungszeiten mit Ruhetag, Reservierungsformular, Impressum nach § 5 DDG, Datenschutzerklärung und eine Cookie-Einwilligung, die nicht notwendige Dienste tatsächlich blockiert.

**Live:** https://gamalelllithy.github.io/wirtshaus-lehner/

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- Kein Backend. Das Reservierungsformular validiert im Browser und zeigt eine Bestätigung; es versendet nichts.
- Schriften (Spectral, Archivo) werden lokal ausgeliefert, keine Verbindung zu Google Fonts.

## Lokal starten

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # erzeugt docs/ (GitHub Pages, Basis /wirtshaus-lehner/)
```

Der Ordner `docs/` wird von GitHub Pages ausgeliefert (Branch `main`, Verzeichnis `/docs`).

## Hinweis

Unternehmen, Adresse und Kontaktdaten sind erfunden. Für eine echte Veröffentlichung müssen Impressum, USt-IdNr. und Kontaktdaten ersetzt werden. Fotos: Pexels (Pexels-Lizenz) und Wikimedia Commons (CC BY-SA); Karte: OpenStreetMap-Mitwirkende (ODbL).

Umsetzung: Gamal Ellithy

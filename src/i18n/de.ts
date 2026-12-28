import type { Dictionary } from "./en";

const de: Dictionary = {
  tagline: "KI-Agent für Windows",
  ui: {
    language: "Sprache",
    skip: "Zum Inhalt springen",
    menu: "Menü öffnen",
    close: "Schließen",
    pause: "Video anhalten",
    play: "Video abspielen",
  },
  nav: {
    how: "So funktioniert’s",
    safety: "Sicherheit",
    pricing: "Preis",
    about: "Über uns",
    faq: "Fragen",
  },
  actions: {
    download: "Nero herunterladen",
    send: "Link an meinen Computer senden",
    seeHow: "So funktioniert’s",
  },
  hero: {
    titleA: "Nennen Sie das Ziel.",
    titleB: "Nero erledigt es.",
    body: "Ein KI-Agent für Ihren Windows-Computer. Er arbeitet mit Ihren Dateien, Apps und Ihrem Code und fragt vor jedem riskanten Schritt.",
    film: "Gestellte Vorführung, beschleunigt. Das Ergebnis hängt vom gewählten KI-Modell ab.",
  },
  examples: {
    label: "Was Sie Nero auftragen können",
    items: [
      ["Eine Präsentation erstellen", "Nennen Sie das Thema. Nero schreibt die Folien und gibt Ihnen eine echte PowerPoint-Datei."],
      ["Einen Fehler beheben", "Nero findet die falsche Zeile, zeigt Ihnen die Änderung und startet die Prüfungen."],
      ["Den Bildschirminhalt erklären", "Markieren Sie einen Text und drücken Sie Alt+G. Nero erklärt, übersetzt oder kürzt ihn direkt dort."],
    ],
  },
  how: {
    label: "So funktioniert’s",
    title: "Sie fragen, Nero arbeitet, Sie entscheiden",
    items: [
      ["Sagen Sie, was Sie brauchen", "Schreiben Sie es so, wie Sie es einem Kollegen sagen würden. Befehle müssen Sie nicht lernen."],
      ["Erst den Plan ansehen", "Nero teilt die Aufgabe in Schritte und zeigt, bei welchem er gerade ist."],
      ["Riskantes geben Sie frei", "Löschen, Senden, Installieren und Terminalbefehle warten auf Ihren Klick. Stop oder Esc beendet die Arbeit sofort."],
      ["Prüfen oder rückgängig machen", "Vor dem Ändern von Dateien speichert Nero einen Wiederherstellungspunkt und prüft danach das Ergebnis. Ein Schritt bringt Sie zurück."],
    ],
  },
  code: {
    title: "Dateien, Code und Agent in einem Fenster",
    body: "Nero Code öffnet Ihr Projekt, liest es, ändert die richtigen Zeilen und führt Befehle aus. Die Seite, an der Sie bauen, steht direkt neben dem Chat.",
    points: [
      ["Dateiliste", "Das ganze Projekt im Blick, jede Datei einen Klick entfernt."],
      ["Editor", "Jede Zeile, die der Agent geändert hat, ist markiert."],
      ["Terminal", "Nero fragt, bevor er einen Befehl ausführt."],
      ["Ergebnis", "Die fertige Seite sehen Sie im selben Fenster."],
    ],
    cli: ["Auch in jedem Terminal", "Geben Sie nero in VS Code oder einem beliebigen Terminal ein, und der Agent startet im aktuellen Ordner."],
    connect: ["Mit Ihren Diensten", "Verbinden Sie GitHub, Notion, Slack, Datenbanken und eigene MCP-Server."],
  },
  browser: {
    title: "Ein Windows-Browser auf Chromium-Basis",
    body: "Nero Browser nutzt dieselbe Technik wie Chrome und Edge, daher öffnen sich vertraute Websites wie gewohnt. Er ist eine eigene App und wird zusammen mit Nero AI installiert.",
  },
  safety: {
    title: "Wohin Ihre Daten gehen",
    items: [
      ["Lokales Modell", "Mit Ollama wird alles auf Ihrem eigenen Computer verarbeitet."],
      ["Online-Modell", "Ihre Anfrage geht nur an den Anbieter, den Sie gewählt haben, und erst, wenn Sie einen Schlüssel hinterlegt haben."],
      ["Passwörter und Schlüssel", "SSH-Schlüssel, Dateien mit Zugangsdaten und Passwortfelder sind für den Agenten gesperrt."],
      ["Isolierung", "Auf Wunsch laufen Befehle in einer abgeschotteten Umgebung: ohne Netzwerk und nur im Projektordner."],
    ],
  },
  setup: {
    title: "In drei Schritten starten",
    steps: [
      ["Herunterladen und installieren", "Nero und Nero Browser kommen in einem Installationsprogramm für Windows."],
      ["Ein Modell verbinden", "Installieren Sie Ollama und laden Sie ein Modell, oder fügen Sie Ihren eigenen API-Schlüssel ein."],
      ["Eine Aufgabe geben", "Öffnen Sie Chat oder Agent und schreiben Sie, was Sie brauchen."],
    ],
    note: "KI-Modelle sind im Installationsprogramm nicht enthalten. Online-Anbieter können für ihre Modelle Geld verlangen.",
    youtube: "Nero bei der Arbeit auf YouTube ansehen",
  },
  pricing: {
    title: "Kostenlos anfangen",
    soonBody: "Nero ist heute kostenlos. Der Pro-Tarif startet bald.",
    freePoints: ["Chat, Agent und Widget", "Lokales Modell oder eigener API-Schlüssel", "Nero Browser wird mitinstalliert"],
    proPoints: ["Alles aus Free", "Nero Code: Editor (IDE) und Terminal", "Sie unterstützen die Entwicklung von Nero"],
    per: "im Monat",
    soon: "Demnächst",
    soonNote: "Pro kann noch nicht bezahlt werden. Sobald es so weit ist, zahlen Sie mit Kaspi; nichts wird automatisch abgebucht.",
    soonAnswer:
      "Ja, Nero lässt sich heute kostenlos herunterladen und nutzen. Bald kommt der Pro-Tarif für {price} im Monat. KI-Modelle und Schnittstellen anderer Anbieter können eigene Kosten haben.",
  },
  about: {
    title: "Wir bauen einen Agenten, der die Arbeit am Computer erledigt",
    body: "Nero antwortet nicht nur: Er arbeitet mit Dateien, dem Terminal und Apps und fragt vor einem riskanten Schritt. Die Oberfläche gibt es auf Kasachisch, Russisch und Englisch.",
    cards: [
      ["Ziel", "Ein Helfer, dem jeder in der eigenen Sprache eine Aufgabe geben kann und der ein fertiges Ergebnis liefert."],
      ["Geschäftsmodell", "Der Download und die Grundfunktionen sind kostenlos. Der Pro-Tarif kostet {price} im Monat."],
      ["Heute", "Die Demoversion Nero 1.0.0 für Windows steht auf dieser Website zum Download bereit."],
      ["Als Nächstes", "Ein Modell, das gleich nach der Anmeldung ohne Schlüssel funktioniert, Office-Dokumente und eine Webversion."],
    ],
    team: "Team",
    founder: "Gründer",
    contact: "Kontakt",
  },
  faq: {
    title: "Fragen und Antworten",
    free: "Ist Nero kostenlos?",
    terminal: ["Kann ich es im Terminal nutzen?", "Ja. Öffnen Sie nach der Installation ein neues Terminal oder VS-Code-Fenster und geben Sie nero ein."],
    items: [
      ["Funktioniert es ohne Internet?", "Ja, mit einem lokalen Modell in Ollama. Die Websuche und Online-Modelle brauchen eine Verbindung."],
      ["Sind KI-Modelle enthalten?", "Nein. Installieren Sie Ollama und laden Sie ein Modell, oder verbinden Sie einen Online-Anbieter mit Ihrem eigenen Schlüssel."],
      ["Welches Windows brauche ich?", "Windows 10 oder 11 mit 64 Bit. Eine Version für Mac oder Linux gibt es noch nicht."],
      [
        "Warum warnt Windows bei der Installation?",
        "Das Installationsprogramm ist noch nicht digital signiert, deshalb kennt Windows es nicht. Laden Sie es nur von dieser Website oder unserer GitHub-Seite herunter und vergleichen Sie den SHA-256-Code mit dem dort veröffentlichten.",
      ],
      [
        "Kann Nero ohne meine Erlaubnis handeln?",
        "Standardmäßig fragt Nero vor dem Löschen, Senden, Installieren und vor Terminalbefehlen. Es gibt auch den Schalter Auto-approve, den nur Sie einschalten können.",
      ],
      ["Welche Sprachen gibt es?", "Diese Website gibt es in 27 Sprachen. Die Oberfläche von Nero 1.0.0 ist auf Kasachisch, Russisch und Englisch."],
      ["Wo liegen meine API-Schlüssel?", "Auf Ihrem Computer, getrennt von den Chat-Einstellungen."],
    ],
  },
  final: "Geben Sie Nero die erste Aufgabe",
  footer: {
    follow: "Folgen Sie uns",
    privacy: "Datenschutz",
  },
  privacy: {
    app: "In Nero: Mit einem lokalen Modell wird alles auf Ihrem Computer verarbeitet. Websuche und Online-Modelle arbeiten erst, wenn Sie sie einschalten. API-Schlüssel werden getrennt von den Chat-Einstellungen gespeichert.",
    site: "Auf dieser Website: keine Analyse und keine Werbung. Ihre Sprachwahl wird in Ihrem Browser gespeichert, die Schriften werden von Google Fonts geladen.",
  },
  alt: {
    film: "Kurzfilm: Nero baut die Website eines Blumenladens, erstellt Folien, behebt einen Fehler und macht einen Screenshot",
    slides: "Von Nero erstellte Folien für den Geschäftsplan eines Blumenladens",
    fix: "Eine Codekorrektur in Nero: eine Zeile entfernt, eine hinzugefügt, Prüfungen bestanden",
    explain: "Das Nero-Fenster erklärt eine markierte Zeile aus einem Quartalsbericht",
    goal: "Ein Auftrag an Nero: Bau eine Website für meinen Blumenladen",
    plan: "Neros Plan für die Website in vier Schritten",
    approval: "Nero bittet um Erlaubnis, den Computer zu steuern, mit den Schaltflächen Approve und Reject",
    checks: "Eine geänderte Datei und eine bestandene Prüfung in Nero",
    window: "Das Fenster von Nero Code: der Chat, die fertige Website eines Cafés und die Dateiliste",
    cli: "Nero schaltet im Terminal auf Wunsch den Ton des Laptops aus",
    browser: "Ein neuer Tab in Nero Browser",
  },
};

export default de;

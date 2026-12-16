// Weitere Inhalte der Seite: Kennzahlen, Demografie, Frühstart-Rente, FAQ, Quiz, Quellen.
// Zahlen bitte nur mit Quelle ändern (Nummer aus QUELLEN unten).

window.KENNZAHLEN = [
  { wert: "18,6 %", label: "Rentenbeitrag vom Bruttolohn – halb zahlst du, halb dein Arbeitgeber", quelle: 13 },
  { wert: "48 %", label: "Rentenniveau, per Haltelinie garantiert bis 2031", quelle: 5 },
  { wert: "42,52 €", label: "Monatsrente für ein Jahr mit Durchschnittsverdienst (ab Juli 2026)", quelle: 16 },
  { wert: "≈ 2 : 1", label: "Beitragszahlende pro Altersrentner – 1962 waren es noch 6", quelle: 9 }
];

// Beitragszahlende pro Altersrentner (Demografie-Wippe)
window.DEMOGRAFIE = [
  { jahr: 1962, wert: 6.0, notiz: "Aufbaujahre: viele Junge, wenige Rentner" },
  { jahr: 1992, wert: 2.7, notiz: "Das Verhältnis hat sich mehr als halbiert" },
  { jahr: 2023, wert: 2.0, notiz: "Heute: rund zwei Beitragszahlende pro Rentner" },
  { jahr: 2030, wert: 1.5, notiz: "Prognose: Die Babyboomer sind größtenteils in Rente" },
  { jahr: 2050, wert: 1.3, notiz: "Prognose: knapp über einer Person pro Rentner" }
];

// Frühstart-Rente – Grundlage: Fachdossier von Emelie Clever (Q2), aktualisiert um den Bundesratsbeschluss
window.FRUEHSTART = {
  fakten: [
    { wert: "10 €", label: "pro Monat zahlt der Staat ein – vom 6. bis zum 18. Geburtstag" },
    { wert: "1.440 €", label: "staatliche Förderung insgesamt über 12 Jahre" },
    { wert: "65", label: "Jahre – erst dann darf das Geld ausgezahlt werden" },
    { wert: "6.840 €", label: "dürfen Eltern zusätzlich pro Jahr einzahlen" }
  ],
  ablauf: [
    "Start mit dem Geburtsjahrgang 2020, rückwirkend für 2026. Jedes Jahr kommen die Kinder dazu, die sechs werden. Wer schon älter ist, geht leer aus.",
    "Eltern eröffnen ein Standarddepot bei einem Anbieter, die Kosten sind auf höchstens 1 % pro Jahr gedeckelt.",
    "Machen die Eltern nichts, sammelt der Staat das Geld ab 2028 in einem Fonds der Bundesbank, angelegt in breit gestreuten Aktien. Bis zum 35. Geburtstag kann man es in einen eigenen Vertrag holen, sonst verfällt der Anspruch.",
    "Bundestag (16.10.2026) und Bundesrat (20.11.2026) haben zugestimmt. Das Gesetz tritt am 1. Januar 2027 in Kraft."
  ],
  // Realitätscheck der 53.000-€-Rechnung
  szenarien: [
    { label: "Werbung des Finanzministeriums", detail: "7 % Rendite pro Jahr, Inflation ignoriert", wert: 53000 },
    { label: "Mit 5 % Rendite", detail: "Rechnung eines Finanzberaters", wert: 19400 },
    { label: "7 % – in heutiger Kaufkraft", detail: "bei 2 % Inflation pro Jahr", wert: 16500 }
  ],
  // haltung: -2 starke Kritik … +2 klare Zustimmung
  positionen: [
    { akteur: "CDU/CSU", gruppe: "Politik", haltung: 2, text: "Rund 35 % der Menschen hängen allein an der gesetzlichen Rente. Wer früh anfängt, profitiert länger vom Zinseszins – und der Kapitalmarkt wird gestärkt." },
    { akteur: "SPD (Michael Thews)", gruppe: "Politik", haltung: 2, text: "Nennt die Frühstart-Rente „etwas Historisches“. Gut sei vor allem, dass die Auffanglösung auch Kinder erreicht, deren Eltern sich nicht kümmern." },
    { akteur: "Grüne", gruppe: "Politik", haltung: -1, text: "Die Idee ja, die Umsetzung nein: Ganze Jahrgänge bleiben außen vor, und reiche Familien können mit 6.840 € pro Jahr viel mehr herausholen." },
    { akteur: "Die Linke", gruppe: "Politik", haltung: -2, text: "Spricht von „privater Kundenakquise auf Staatskosten“: Bis 2030 könnten rund 1,2 Mrd. € Steuergeld in private Verträge fließen." },
    { akteur: "AfD", gruppe: "Politik", haltung: -1, text: "Hält 10 € für viel zu wenig und fordert ein „Junior-Spardepot“ mit 100 € pro Monat und Kind." },
    { akteur: "Deutsche Kreditwirtschaft", gruppe: "Verbände", haltung: 1, text: "Sinnvolle Ergänzung zum Altersvorsorgedepot. Banken und Fondsverband kritisieren aber das Verbot von Abschluss- und Vertriebskosten." },
    { akteur: "Versicherungswirtschaft (GDV)", gruppe: "Verbände", haltung: 1, text: "Grundsätzlich dafür – fordert aber, die Förderung auf alle Geburtsjahrgänge auszuweiten." },
    { akteur: "Verbraucherzentrale Bundesverband", gruppe: "Verbände", haltung: -1, text: "Die Grenze von 6.840 € pro Jahr sei viel zu hoch und könne die Vermögensunterschiede zwischen Familien vergrößern." },
    { akteur: "Bund der Versicherten", gruppe: "Verbände", haltung: -1, text: "Will die Förderung über staatlich verwaltete Kapitalkonten abwickeln statt über private Verträge." },
    { akteur: "Ulrike Malmendier (UC Berkeley)", gruppe: "Wissenschaft", haltung: 2, text: "Innovativer Ansatz: Wer früh eigene Erfahrungen mit Geldanlage macht, legt später oft anders – besser – an." },
    { akteur: "Anja Bonfig & Harald Hantke", gruppe: "Wissenschaft", haltung: -1, text: "Ein Depot zu beobachten ist noch keine Finanzbildung. Dazu gehört, Chancen und Risiken kritisch selbst abzuwägen." }
  ],
  urteil: {
    autorin: "Emelie Clever, Q2",
    pro: [
      "Der Staat legt schon im Kindesalter einen Grundstein – ohne dass Familien selbst zahlen oder etwas beantragen müssen.",
      "Die lange Anlagedauer lässt den Zinseszins wirken.",
      "Früher Kontakt mit dem Kapitalmarkt kann Berührungsängste abbauen."
    ],
    contra: [
      "10 € im Monat schließen keine Rentenlücke. Die 53.000 € gelten nur bei 7 % Rendite und ohne Inflation.",
      "Ein Kind von Ende 2019 bekommt nichts, eines von Anfang 2020 schon – Ungleichbehandlung allein nach Geburtsdatum.",
      "Zusätzliche Einzahlungen können sich vor allem wohlhabende Familien leisten.",
      "Ein Depot ersetzt keine Finanzbildung in der Schule."
    ],
    fazit: "Ein sinnvoller erster Schritt, aber in dieser Form nicht gerecht genug: Die Förderung sollte mehr Jahrgänge erreichen, weniger vom Geld der Eltern abhängen und durch echten Finanzunterricht ergänzt werden."
  }
};

window.FAQ = [
  { frage: "Bekomme ich später überhaupt noch Rente?", antwort: "Ja. Wer einzahlt, erwirbt einen gesetzlichen Anspruch – die gesetzliche Rente wird nicht einfach abgeschafft. Die eigentliche Frage ist, wie hoch sie im Verhältnis zu deinem Lohn ausfällt und ab welchem Alter du sie bekommst." },
  { frage: "Wie viel zahle ich in die Rentenversicherung ein?", antwort: "2026 sind es 18,6 % deines Bruttolohns. Die Hälfte, also 9,3 %, zahlst du, die andere Hälfte dein Arbeitgeber. Bei 2.500 € brutto sind das 232,50 € von dir pro Monat. Auch Azubis zahlen schon ein." },
  { frage: "Was bedeutet „Rentenniveau 48 %“?", antwort: "Nicht, dass du 48 % deines letzten Gehalts bekommst. Das Rentenniveau vergleicht eine Modellrente – 45 Jahre lang genau Durchschnittslohn verdient – mit dem aktuellen Durchschnittslohn. Es ist eine Rechengröße, die zeigt, ob Renten mit den Löhnen mithalten." },
  { frage: "Wie wird meine Rente berechnet?", antwort: "Über Entgeltpunkte. Für ein Jahr mit genau Durchschnittsverdienst gibt es einen Punkt. Jeder Punkt ist seit Juli 2026 42,52 € Monatsrente wert. 45 Jahre Durchschnittsverdienst ergeben also rund 1.913 € brutto im Monat – vor Steuern und Krankenversicherung." },
  { frage: "Was sind die drei Säulen der Altersvorsorge?", antwort: "1. Die gesetzliche Rente (Pflicht für Beschäftigte, Umlageverfahren). 2. Die betriebliche Altersvorsorge über den Arbeitgeber. 3. Die private Vorsorge, z. B. ab 2027 das geförderte Altersvorsorgedepot oder ein eigener ETF-Sparplan." },
  { frage: "Was ist das Altersvorsorgedepot?", antwort: "Der Nachfolger der Riester-Rente ab 1. Januar 2027: ein staatlich gefördertes Depot, in dem du ohne Garantiezwang in Fonds und ETFs anlegen kannst. Auf die ersten 360 € Eigenbeitrag im Jahr gibt der Staat 50 % dazu, auf Beiträge bis 1.800 € weitere 25 % – maximal 540 € Grundzulage im Jahr. Wer vor dem 25. Geburtstag abschließt, bekommt einmalig 200 € Bonus. Ausgezahlt wird frühestens mit 65. Beim Standarddepot sind die Kosten auf 1 % pro Jahr gedeckelt." },
  { frage: "Was ist die Kapitalrente?", antwort: "Ein Vorschlag der Rentenkommission: Zusätzlich zum Rentenbeitrag zahlen Beschäftigte 1 % und Arbeitgeber 1 % des Bruttolohns auf ein eigenes Kapitalkonto, das breit gestreut am Aktienmarkt angelegt wird – nach schwedischem Vorbild und mit Kosten von höchstens 0,1 % pro Jahr. Im Gegensatz zum Altersvorsorgedepot wäre sie verpflichtend. Ein Gesetz gibt es noch nicht; als Start ist „idealerweise“ 2028 genannt." },
  { frage: "Bekommen Frauen weniger Rente als Männer?", antwort: "Ja, deutlich. Laut einer Auswertung von ZEIT ONLINE mit Daten der Rentenversicherung bekamen Männer 2022 im Schnitt 1.295 € Rente netto im Monat, Frauen nur 863 €. Gründe sind vor allem kürzere Erwerbszeiten, etwa durch Kindererziehung und Teilzeit, und frühere Lohnunterschiede. Die Lücke wird langsam kleiner, liegt aber noch bei über 400 € im Monat." },
  { frage: "Was ist ein ETF – und warum reden alle davon?", antwort: "Ein ETF ist ein börsengehandelter Fonds, der einen Index wie den MSCI World nachbildet. Mit einer Sparrate kaufst du kleine Anteile an hunderten bis tausenden Unternehmen auf einmal. Das streut das Risiko, die Kosten sind meist niedrig. Kurzfristig kann der Wert aber deutlich fallen – ETFs eignen sich für lange Zeiträume." },
  { frage: "Muss ich im Minijob einzahlen?", antwort: "Minijobs sind heute rentenversicherungspflichtig, du kannst dich aber befreien lassen – dein Eigenanteil liegt bei 3,6 %. Nach dem aktuellen Reformkompromiss sollen Minijobs ab 2028 grundsätzlich versicherungspflichtig werden, mit Ausnahme von Schülerinnen und Schülern." },
  { frage: "Wann sollte ich mit privater Vorsorge anfangen?", antwort: "Je früher, desto mehr Zeit hat der Zinseszins. Probier im Rechner auf dieser Seite aus, was ein späterer Start ausmacht. Unser Interviewpartner rät: erst Überblick über Einnahmen und Ausgaben, eine Rücklage aufbauen, dann einen kleinen regelmäßigen Betrag sparen. Das ist keine Anlageberatung – informier dich vorher gut, z. B. bei der Verbraucherzentrale." }
];

window.QUIZ = [
  { frage: "Ab welchem Alter gab es 1891 die erste gesetzliche Altersrente?", optionen: ["60", "65", "70", "75"], richtig: 2, erklaerung: "Bismarcks Rente gab es ab 70 – die meisten Arbeiter erreichten dieses Alter nicht." },
  { frage: "Was bedeutet Umlageverfahren?", optionen: ["Jeder spart für sich selbst an", "Die Beiträge von heute zahlen die Renten von heute", "Der Staat zahlt alle Renten aus Steuern", "Das Geld wird komplett in Aktien angelegt"], richtig: 1, erklaerung: "Seit 1957 finanzieren die Arbeitenden direkt die aktuellen Renten – der Generationenvertrag." },
  { frage: "Wie viele Beitragszahlende kamen 1962 auf einen Altersrentner?", optionen: ["Zwei", "Vier", "Sechs", "Zehn"], richtig: 2, erklaerung: "1962 waren es sechs, heute sind es rund zwei." },
  { frage: "Rentenniveau 48 % heißt …", optionen: ["Ich bekomme 48 % meines letzten Gehalts", "Eine Modellrente liegt bei 48 % des Durchschnittslohns", "48 % der Rentner sind arm", "Der Beitrag liegt bei 48 %"], richtig: 1, erklaerung: "Das Rentenniveau ist eine Rechengröße mit einer Modellrente nach 45 Jahren Durchschnittsverdienst." },
  { frage: "Wie hoch ist der Rentenbeitrag 2026?", optionen: ["9,3 %", "14,6 %", "18,6 %", "22 %"], richtig: 2, erklaerung: "18,6 % vom Bruttolohn – die Hälfte davon (9,3 %) zahlst du selbst." }
];

window.QUELLEN = [
  { nr: 1, titel: "Deutsche Rentenversicherung: Geschichte der Rentenversicherung", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Historie/historie_node.html" },
  { nr: 2, eigen: true, titel: "Fachdossier „Die Frühstart-Rente“, Emelie Clever (Q2), Stand 6.11.2026", url: "" },
  { nr: 3, titel: "Deutsche Rentenversicherung: Rentenpaket 2025 – Was steckt drin?", url: "https://www.deutsche-rentenversicherung.de/SharedDocs/FAQ/Gesetzesaenderungen/rentenpaket-2025/Rentenpaket-2025.html" },
  { nr: 4, titel: "Deutscher Bundestag: Rentenpaket 2025 (Dezember 2025)", url: "https://www.bundestag.de/dokumente/textarchiv/2025/kw49-de-rentenpaket-1128720" },
  { nr: 5, titel: "PwC Steuern & Recht: Bundesrat stimmt Rentenpaket 2025 zu (19.12.2025)", url: "https://blogs.pwc.de/de/steuern-und-recht/article/252522/bundesrat-stimmt-rentenpaket-2025-zu/" },
  { nr: 6, titel: "ZDFheute: Das sind die 33 Empfehlungen der Rentenkommission (22.06.2026)", url: "https://www.zdfheute.de/politik/deutschland/rente-kommission-bericht-eintrittsalter-beitragszahler-100.html" },
  { nr: 7, titel: "Deutsche Rentenversicherung: Stellungnahme zum Bericht der Alterssicherungskommission (23.06.2026)", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2026/260623-stellungnahme-bericht-ask.html" },
  { nr: 8, titel: "vorwärts: Rentenreform 2026 – das ist der Kompromiss von Union und SPD (02.12.2026)", url: "https://www.vorwaerts.de/inland/rentenreform-2026-kompromiss-spd-union" },
  { nr: 9, titel: "Statista: Verhältnis von Altersrentnern zu Beitragszahlern (Daten: DRV, BiB, IW-Prognose)", url: "https://de.statista.com/infografik/25751/altersrentner-und-beitragszahler-in-der-rentenversicherung-in-deutschland/" },
  { nr: 10, titel: "Bundesregierung: Private Altersvorsorge wird attraktiver (Riester-Nachfolge)", url: "https://www.bundesregierung.de/breg-de/schwerpunkte/wirksam-regieren/reform-private-altersvorsorge-2400072" },
  { nr: 11, titel: "Deutsche Rentenversicherung: Altersvorsorge-Reformgesetz – Reform der Riester-Rente startet 2027", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Moeglichkeiten-der-Altersvorsorge/Altervorsorgereformgesetz" },
  { nr: 12, titel: "cash.online: Frühstartrente beschlossen – Altersvorsorgedepot 2027 startet für Kinder", url: "https://www.cash-online.de/a/fruehstartrente-beschlossen-altersvorsorgedepot-2027-startet-fuer-kinder-731128/" },
  { nr: 13, titel: "Bundesregierung: Rentenversicherungsbericht 2026", url: "https://www.bundesregierung.de/breg-de/aktuelles/rentenversicherungsbericht-2026-2461526" },
  { nr: 14, titel: "cash.online: Warum die Renten steigen und das Rentenniveau trotzdem sinkt", url: "https://www.cash-online.de/a/warum-die-renten-steigen-und-das-rentenniveau-trotzdem-sinkt-731079/" },
  { nr: 15, titel: "Personalwirtschaft: Rentenreform zieht sich offenbar bis 2027 (Dezember 2026)", url: "https://www.personalwirtschaft.de/news/arbeitsrecht/rentenreform-koalition-schraenkt-rente-mit-63-deutlich-ein-212012" },
  { nr: 16, titel: "Deutsche Rentenversicherung Rheinland: Rentenanpassung zum 1. Juli 2026", url: "https://www.deutsche-rentenversicherung.de/SharedDocs/Newsletter/DE/Rheinland/Fachinfos/26-03-nl-fachinfo" },
  { nr: 17, titel: "Deutscher Bundestag: Bundestag beschließt die Frühstartrente (16.10.2026)", url: "https://www.bundestag.de/dokumente/textarchiv/2026/kw42-de-fruehstartrente-1223624" },
  { nr: 18, titel: "Deutsche Rentenversicherung Rheinland: 65 Jahre Rentenreform von 1957", url: "https://www.deutsche-rentenversicherung.de/Rheinland/DE/Presse/Pressemitteilungen/2022/220120_65_jahre_rentenreform.html" },
  { nr: 19, eigen: true, titel: "Fachdossier „Das Altersvorsorgedepot“, Nele Clever (Q2), Stand 9.11.2026", url: "" },
  { nr: 20, eigen: true, titel: "Fachdossier „Die Kapitalrente“ (Q2), Stand 8.11.2026", url: "" },
  { nr: 21, eigen: true, titel: "Fachdossier „Das Rentenalter an die Lebenserwartung koppeln“, Sarah Tang (Q2), Stand 12.11.2026", url: "" },
  { nr: 22, eigen: true, titel: "Interview zur Altersvorsorge mit einem Vermögensberater, geführt von Frieda (Q2), Stand 7.12.2026", url: "" },
  { nr: 23, eigen: true, titel: "Eigene Umfrage unter 81 jungen Menschen, 16.11.2026 (Rohdaten: data/umfrage.csv)", url: "data/umfrage.csv" },
  { nr: 24, titel: "ZEIT ONLINE: So viel Rente beziehen die Deutschen – Auswertung der Nettorenten 2022 (Daten: Deutsche Rentenversicherung), abgerufen 14.12.2026", url: "" },
  { nr: 25, titel: "ZDFheute: Schwarz-rote Koalition verschiebt Rentenreform auf 2027 (08.12.2026)", url: "https://www.zdfheute.de/politik/deutschland/rente-reform-verschoben-schwarz-rote-koalition-100.html" }
];

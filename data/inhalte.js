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

// Quiz: Fragen zu allen Kapiteln der Seite, ausgewählt nach dem, was für junge Menschen wichtig ist
window.QUIZ = [
  { frage: "Du startest deinen ersten Job. Wie viel von deinem Bruttolohn geht in die gesetzliche Rentenversicherung?",
    optionen: ["9,3 % – und das zahlst du komplett allein", "18,6 % – die Hälfte davon zahlt dein Arbeitgeber", "18,6 % – und das zahlst du komplett allein", "25 % – der Staat übernimmt die Hälfte"],
    richtig: 1, erklaerung: "2026 sind es 18,6 %. Du zahlst 9,3 %, dein Arbeitgeber die andere Hälfte. Das gilt auch schon in der Ausbildung." },
  { frage: "Was passiert mit dem Geld, das du in die gesetzliche Rente einzahlst?",
    optionen: ["Es wird für dich persönlich angespart", "Es wird komplett in Aktien angelegt", "Es bezahlt direkt die Renten der heutigen Rentnerinnen und Rentner", "Es geht in den allgemeinen Staatshaushalt"],
    richtig: 2, erklaerung: "Das ist das Umlageverfahren, der Generationenvertrag seit 1957: Später zahlt die nächste Generation deine Rente." },
  { frage: "Warum gerät der Generationenvertrag unter Druck?",
    optionen: ["Weil die Renten jedes Jahr halbiert werden", "Weil 1962 sechs Beitragszahlende auf einen Rentner kamen – heute sind es nur noch rund zwei", "Weil junge Menschen keine Beiträge mehr zahlen müssen", "Weil es seit 2020 keine Rentenerhöhungen mehr gibt"],
    richtig: 1, erklaerung: "Wir leben länger und es werden weniger Kinder geboren. Bis 2050 könnten es nur noch 1,3 Beitragszahlende pro Rentner sein." },
  { frage: "Das Rentenniveau liegt bis 2031 bei 48 %. Was heißt das für dich?",
    optionen: ["Du bekommst später 48 % deines letzten Gehalts", "Eine Modellrente nach 45 Jahren Durchschnittslohn liegt bei 48 % des heutigen Durchschnittslohns", "48 % aller Rentner sind arm", "Du darfst ab 48 in Rente gehen"],
    richtig: 1, erklaerung: "Das Rentenniveau ist eine Rechengröße. Wie viel Rente du persönlich bekommst, hängt von deinen eigenen Beitragsjahren und deinem Verdienst ab." },
  { frage: "Was planen Rentenkommission und Koalition für das Rentenalter nach 2031?",
    optionen: ["Es bleibt für immer bei 67", "Alle dürfen wieder mit 63 in Rente", "Es steigt mit der Lebenserwartung: Gewonnene Lebenszeit wird 2:1 auf Arbeit und Rente aufgeteilt", "Ab 2032 gilt sofort die Rente mit 70"],
    richtig: 2, erklaerung: "Ein Jahr mehr Lebenserwartung hieße: acht Monate länger arbeiten, vier Monate länger Rente. Beschlossen ist das noch nicht – das Kabinett entscheidet 2027." },
  { frage: "Du sparst 50 € im Monat bei 5 % Rendite bis 67. Was bringt es, mit 18 statt mit 28 anzufangen?",
    optionen: ["Ungefähr 6.000 € mehr – genau das, was du zusätzlich einzahlst", "Rund 52.000 € mehr, obwohl du nur 6.000 € mehr einzahlst", "Gar nichts, die Rendite ist ja gleich", "Es lohnt sich erst ab 500 € im Monat"],
    richtig: 1, erklaerung: "Das ist der Zinseszins: Erträge bringen selbst wieder Erträge. Probier es im Rechner aus – Zeit ist beim Sparen der größte Hebel." },
  { frage: "Ab 2027 gibt es das Altersvorsorgedepot. Was bekommst du, wenn du vor deinem 25. Geburtstag abschließt?",
    optionen: ["Einmalig 200 € Bonus vom Staat", "Eine Garantie auf alle Einzahlungen", "Die Auszahlung schon ab 55", "Die doppelte Grundzulage für immer"],
    richtig: 0, erklaerung: "Dazu kommen die Zulagen: 50 % auf die ersten 360 € im Jahr, 25 % auf alles bis 1.800 €. Ausgezahlt wird frühestens mit 65." },
  { frage: "Wer bekommt die Frühstart-Rente?",
    optionen: ["Alle unter 18 – also auch ihr", "Kinder ab Geburtsjahrgang 2020: 10 € im Monat vom 6. bis zum 18. Geburtstag", "Nur Kinder aus Familien mit wenig Geld", "Alle, die eine Ausbildung beginnen"],
    richtig: 1, erklaerung: "Ältere Jahrgänge gehen leer aus – einer der Hauptkritikpunkte im Fachdossier." },
  { frage: "Was hat unsere Umfrage unter 81 jungen Menschen ergeben?",
    optionen: ["Die meisten verlassen sich voll auf die gesetzliche Rente", "59 % geben der gesetzlichen Rente höchstens 3 von 10 Punkten Zuversicht", "Fast niemand weiß, was ETFs sind", "Alle rechnen damit, mit 63 in Rente zu gehen"],
    richtig: 1, erklaerung: "Im Schnitt lag die Zuversicht bei 3,5 von 10. Gleichzeitig wissen 64 %, was ETFs und Aktien sind." }
];

window.QUELLEN = [
  { nr: 1, titel: "Deutsche Rentenversicherung: Geschichte der Rentenversicherung", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Historie/historie_node.html" },
  { nr: 2, eigen: true, titel: "Fachdossier „Die Frühstart-Rente“, Emelie Clever (Q2), Stand 6.11.2026 (PDF)", url: "dossiers/Fachdossier-Fruehstart-Rente.pdf" },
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
  { nr: 19, eigen: true, titel: "Fachdossier „Das Altersvorsorgedepot“, Nele Clever (Q2), Stand 9.11.2026 (PDF)", url: "dossiers/Fachdossier-Altersvorsorgedepot.pdf" },
  { nr: 20, eigen: true, titel: "Fachdossier „Die Kapitalrente“, Frieda Pilz (Q2), Stand 8.11.2026 (PDF)", url: "dossiers/Fachdossier-Kapitalrente.pdf" },
  { nr: 21, eigen: true, titel: "Fachdossier „Das Rentenalter an die Lebenserwartung koppeln“, Sarah Tang (Q2), Stand 12.11.2026 (PDF)", url: "dossiers/Fachdossier-Rentenalter-Lebenserwartung.pdf" },
  { nr: 22, eigen: true, titel: "Interview zur Altersvorsorge mit einem Vermögensberater, geführt von Frieda Pilz (Q2), Stand 7.12.2026", url: "" },
  { nr: 23, eigen: true, titel: "Eigene Umfrage unter 81 jungen Menschen, Dezember 2026 (Rohdaten als CSV)", url: "data/umfrage.csv" },
  { nr: 24, titel: "ZEIT ONLINE: So viel Rente beziehen die Deutschen – Auswertung der Nettorenten 2022 (Daten: Deutsche Rentenversicherung), abgerufen 14.12.2026", url: "" },
  { nr: 25, titel: "ZDFheute: Schwarz-rote Koalition verschiebt Rentenreform auf 2027 (08.12.2026)", url: "https://www.zdfheute.de/politik/deutschland/rente-reform-verschoben-schwarz-rote-koalition-100.html" }
];

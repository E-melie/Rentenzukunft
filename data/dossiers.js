// Unsere vier Fachdossiers – jeweils gleich aufgebaut:
// titel, frage, autorin, stand, status, pdf {datei, groesse}, kurz, fakten[], ablauf[], grafik, positionen[], urteil
// haltung in positionen: -2 klare Kritik, -1 eher kritisch, 0 gemischt, 1 eher dafür, 2 klare Zustimmung
// grafik.typ: "balken" (Vergleich), "zulage" (Mini-Rechner), "aufteilung" (2:1-Regel)
window.DOSSIERS = [
  {
    id: "fruehstart",
    titel: "Die Frühstart-Rente",
    frage: "Startkapital für alle Kinder oder Förderung von Ungleichheiten?",
    autorin: "Emelie Clever",
    stand: "6. November 2026",
    status: "Beschlossen – Start am 1. Januar 2027",
    pdf: { datei: "dossiers/Fachdossier-Fruehstart-Rente.pdf", groesse: "504 KB" },
    kurz: "Der Staat zahlt jedem Kind vom 6. bis zum 18. Geburtstag 10 € im Monat in ein Depot für die Altersvorsorge.",
    fakten: [
      { wert: "10 €", label: "pro Monat vom Staat – vom 6. bis zum 18. Geburtstag" },
      { wert: "1.440 €", label: "staatliche Förderung insgesamt über 12 Jahre" },
      { wert: "65", label: "Jahre – erst dann darf das Geld ausgezahlt werden" },
      { wert: "6.840 €", label: "dürfen Eltern zusätzlich pro Jahr einzahlen" }
    ],
    ablauf: [
      "Start mit dem Geburtsjahrgang 2020, rückwirkend für 2026. Jedes Jahr kommen die Kinder dazu, die sechs werden. Wer schon älter ist, geht leer aus.",
      "Eltern eröffnen ein Standarddepot bei einem Anbieter, die Kosten sind auf höchstens 1 % pro Jahr gedeckelt.",
      "Machen die Eltern nichts, sammelt der Staat das Geld ab 2028 in einem Fonds der Bundesbank. Bis zum 35. Geburtstag kann man es in einen eigenen Vertrag holen, sonst verfällt der Anspruch.",
      "Bundestag (16.10.2026) und Bundesrat (20.11.2026) haben zugestimmt."
    ],
    grafik: {
      typ: "balken",
      titel: "Werden es wirklich 53.000 €?",
      text: "Das Finanzministerium wirbt mit dieser Summe für 10 € im Monat. Sie hängt stark an den Annahmen.",
      eintraege: [
        { label: "Werbung des Finanzministeriums", detail: "7 % Rendite pro Jahr, Inflation ignoriert", wert: 53000, anzeige: "53.000 €" },
        { label: "Mit 5 % Rendite", detail: "Rechnung eines Finanzberaters", wert: 19400, anzeige: "19.400 €" },
        { label: "7 % – in heutiger Kaufkraft", detail: "bei 2 % Inflation pro Jahr", wert: 16500, anzeige: "16.500 €" }
      ]
    },
    positionen: [
      { akteur: "CDU/CSU", kurz: "CDU/CSU", gruppe: "Politik", haltung: 2, text: "Rund 35 % der Menschen hängen allein an der gesetzlichen Rente. Wer früh anfängt, profitiert länger vom Zinseszins – und der Kapitalmarkt wird gestärkt." },
      { akteur: "SPD (Michael Thews)", kurz: "SPD", gruppe: "Politik", haltung: 2, text: "Nennt die Frühstart-Rente „etwas Historisches“. Gut sei vor allem, dass die Auffanglösung auch Kinder erreicht, deren Eltern sich nicht kümmern." },
      { akteur: "Grüne", kurz: "Grüne", gruppe: "Politik", haltung: -1, text: "Die Idee ja, die Umsetzung nein: Ganze Jahrgänge bleiben außen vor, und reiche Familien können mit 6.840 € pro Jahr viel mehr herausholen." },
      { akteur: "Die Linke", kurz: "Linke", gruppe: "Politik", haltung: -2, text: "Spricht von „privater Kundenakquise auf Staatskosten“: Bis 2030 könnten rund 1,2 Mrd. € Steuergeld in private Verträge fließen." },
      { akteur: "AfD", kurz: "AfD", gruppe: "Politik", haltung: -1, text: "Hält 10 € für viel zu wenig und fordert ein „Junior-Spardepot“ mit 100 € pro Monat und Kind." },
      { akteur: "Deutsche Kreditwirtschaft", kurz: "Kreditwirtschaft", gruppe: "Verbände", haltung: 1, text: "Sinnvolle Ergänzung zum Altersvorsorgedepot. Banken und Fondsverband kritisieren aber das Verbot von Abschluss- und Vertriebskosten." },
      { akteur: "Versicherungswirtschaft (GDV)", kurz: "GDV", gruppe: "Verbände", haltung: 1, text: "Grundsätzlich dafür – fordert aber, die Förderung auf alle Geburtsjahrgänge auszuweiten." },
      { akteur: "Verbraucherzentrale Bundesverband", kurz: "Verbraucherzentrale", gruppe: "Verbände", haltung: -1, text: "Die Grenze von 6.840 € pro Jahr sei viel zu hoch und könne die Vermögensunterschiede zwischen Familien vergrößern." },
      { akteur: "Bund der Versicherten", kurz: "Bund der Versicherten", gruppe: "Verbände", haltung: -1, text: "Will die Förderung über staatlich verwaltete Kapitalkonten abwickeln statt über private Verträge." },
      { akteur: "Ulrike Malmendier (UC Berkeley)", kurz: "Malmendier", gruppe: "Wissenschaft", haltung: 2, text: "Innovativer Ansatz: Wer früh eigene Erfahrungen mit Geldanlage macht, legt später oft anders – besser – an." },
      { akteur: "Anja Bonfig & Harald Hantke", kurz: "Bonfig & Hantke", gruppe: "Wissenschaft", haltung: -1, text: "Ein Depot zu beobachten ist noch keine Finanzbildung. Dazu gehört, Chancen und Risiken kritisch selbst abzuwägen." }
    ],
    urteil: {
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
  },

  {
    id: "depot",
    titel: "Das Altersvorsorgedepot",
    frage: "Was kommt nach der Riester-Rente?",
    autorin: "Nele Clever",
    stand: "9. November 2026",
    status: "Beschlossen – Start am 1. Januar 2027",
    pdf: { datei: "dossiers/Fachdossier-Altersvorsorgedepot.pdf", groesse: "81 KB" },
    kurz: "Ab 2027 ersetzt ein staatlich gefördertes Depot die Riester-Rente für neue Verträge – ohne Garantiezwang, mit Fonds und ETFs.",
    fakten: [
      { wert: "540 €", label: "Grundzulage pro Jahr höchstens" },
      { wert: "200 €", label: "Bonus einmalig für alle, die vor dem 25. Geburtstag abschließen" },
      { wert: "1 %", label: "Kostendeckel pro Jahr – gilt aber nur für das Standarddepot" },
      { wert: "65–70", label: "Jahre: In diesem Alter beginnt die Auszahlung" }
    ],
    ablauf: [
      "Drei Formen: Im freien Depot wählt man selbst die Fonds und ETFs, im gesteuerten gibt der Anbieter einen Rendite- und einen Sicherheitsbaustein vor. Das Standarddepot muss jeder Anbieter haben.",
      "Auf die ersten 360 € Eigenbeitrag im Jahr legt der Staat 50 % drauf, auf alles bis 1.800 € weitere 25 %. Mindestens 120 € im Jahr muss man selbst einzahlen.",
      "Pro Kind gibt es bis zu 300 € Kinderzulage – voll schon ab 25 € im Monat. Erstmals werden auch Selbstständige gefördert.",
      "Steuern zahlt man erst bei der Auszahlung. Dann wählt man eine lebenslange Rente oder einen Auszahlungsplan bis mindestens 85."
    ],
    grafik: {
      typ: "zulage",
      titel: "Wie viel legt der Staat drauf?",
      text: "Stell ein, wie viel du im Monat einzahlen würdest."
    },
    positionen: [
      { akteur: "CDU/CSU", kurz: "CDU/CSU", gruppe: "Politik", haltung: 2, text: "Das Depot sei kostengünstiger, flexibler und renditestärker als Riester." },
      { akteur: "SPD", kurz: "SPD", gruppe: "Politik", haltung: 2, text: "Nennt das öffentliche Standarddepot einen historischen Meilenstein." },
      { akteur: "Grüne", kurz: "Grüne", gruppe: "Politik", haltung: 0, text: "Loben das öffentliche Standarddepot, kritisieren aber das unübersichtliche Angebot. Ihr Gegenvorschlag: ein Bürgerfonds nach schwedischem Vorbild. Bei der Abstimmung enthielten sie sich." },
      { akteur: "AfD", kurz: "AfD", gruppe: "Politik", haltung: 0, text: "Begrüßt Kinderzulage und Zugang für Selbstständige, will aber eine niedrigere Kostengrenze und einen ETF-Sparplan als zertifizierte Vorsorge. Enthaltung." },
      { akteur: "Die Linke", kurz: "Linke", gruppe: "Politik", haltung: -2, text: "Hält private Vorsorge für gescheitert und fordert eine gesetzliche Rente für alle. Stimmte dagegen." },
      { akteur: "Deutsche Kreditwirtschaft", kurz: "Kreditwirtschaft", gruppe: "Verbände", haltung: 1, text: "Begrüßt die Reform und will den Kostendeckel sogar abschaffen – Wettbewerb sorge für niedrige Preise." },
      { akteur: "Verbraucherzentrale Bundesverband", kurz: "Verbraucherzentrale", gruppe: "Verbände", haltung: -1, text: "Hält die Kosten für zu hoch und fordert ein öffentliches Standardprodukt nach schwedischem Vorbild." },
      { akteur: "Deutscher Gewerkschaftsbund (DGB)", kurz: "DGB", gruppe: "Verbände", haltung: -1, text: "Sieht Geringverdiener und Alleinerziehende benachteiligt." },
      { akteur: "Ulrike Malmendier (UC Berkeley)", kurz: "Malmendier", gruppe: "Wissenschaft", haltung: -1, text: "Ohne automatische Teilnahme würden bildungsferne Haushalte nicht erreicht." },
      { akteur: "DIW", kurz: "DIW", gruppe: "Wissenschaft", haltung: -1, text: "Nur 7 % der Riester-Sparer gehören zum ärmsten Fünftel. Weil die Förderung von der Einzahlung abhängt, profitieren Besserverdienende – das DIW schlägt deshalb eine Pflicht statt Freiwilligkeit vor." }
    ],
    urteil: {
      pro: [
        "Hohe Förderung: bis zu 540 € Grundzulage im Jahr plus Kinderzulage.",
        "Erstmals werden auch Selbstständige gefördert.",
        "Kostengrenze beim Standarddepot und freie Wahl zwischen Garantie und Rendite.",
        "Wer schon einen ETF-Sparplan hat, kann dieselbe Anlage gefördert nutzen."
      ],
      contra: [
        "Die volle Zulage gibt es erst ab 150 € im Monat – Geringverdienende haben weniger davon.",
        "Ohne Garantie sind Verluste möglich, auch kurz vor Rentenbeginn.",
        "Die vielen Produkte können Laien überfordern, und im freien Depot gibt es keine Kostengrenze."
      ],
      fazit: "Eine gute Ergänzung zur gesetzlichen Rente – besonders für Selbstständige, Familien und alle, die ohnehin am Kapitalmarkt sparen. Ersetzen kann es die gesetzliche Rente nicht. Und weil die Förderung von der Einzahlung abhängt, profitieren Besserverdienende stärker."
    }
  },

  {
    id: "kapitalrente",
    titel: "Die Kapitalrente",
    frage: "Ein Teil der Rente vom Aktienmarkt – Pflicht für alle?",
    autorin: "Frieda Pilz",
    stand: "8. November 2026",
    status: "Empfohlen von der Rentenkommission – Gesetz noch offen, Start 2028 geplant",
    pdf: { datei: "dossiers/Fachdossier-Kapitalrente.pdf", groesse: "43 KB" },
    kurz: "Zusätzlich zum Rentenbeitrag soll ein kleiner Teil des Lohns auf ein eigenes Konto fließen, das breit gestreut am Aktienmarkt angelegt wird – verpflichtend, nach schwedischem Vorbild.",
    fakten: [
      { wert: "1 % + 1 %", label: "vom Bruttolohn – je zur Hälfte von dir und deinem Arbeitgeber" },
      { wert: "0,1 %", label: "Kosten pro Jahr höchstens" },
      { wert: "≈ 35 Mrd. €", label: "kämen pro Jahr zusammen" },
      { wert: "2028", label: "„idealerweise“ der Start, laut Kommission" }
    ],
    ablauf: [
      "Der Beitrag steigt schrittweise um 0,5 Prozentpunkte pro Jahr, bis zusammen 2 % erreicht sind – zusätzlich zu den 18,6 % für die gesetzliche Rente.",
      "Jede versicherte Person bekommt ein eigenes Kapitalkonto. Der Arbeitgeber zieht die Beiträge ein.",
      "Angelegt wird in einem öffentlichen Fonds, etwa beim Kenfo oder der Bundesbank. Wer will, kann zertifizierte private Fonds wählen.",
      "Ausgezahlt wird zusammen mit der gesetzlichen Rente. Weil es eine Sozialversicherung ist, kann man das Guthaben nicht vererben."
    ],
    grafik: {
      typ: "balken",
      titel: "Was bringt das am Ende?",
      text: "Hochrechnung des ZEW bei durchschnittlichem Verdienst: Je früher man einzahlt, desto mehr lohnt es sich.",
      eintraege: [
        { label: "22-Jährige, 45 Jahre Einzahlung", detail: "zusätzliche Rente pro Monat", wert: 777, anzeige: "+777 €" },
        { label: "47-Jähriger, 20 Jahre Einzahlung", detail: "zusätzliche Rente pro Monat", wert: 150, anzeige: "+150 €" }
      ],
      notiz: "Vorbild Schweden: Der staatliche Fonds AP7 Såfa brachte 2000 bis 2025 im Schnitt rund 11 % Rendite pro Jahr – verlor 2022 aber knapp 10 %."
    },
    positionen: [
      { akteur: "CDU/CSU (Stefan Nacke)", kurz: "CDU/CSU", gruppe: "Politik", haltung: 2, text: "Die gesetzliche Rente bleibe die tragende Säule. Die Kapitalrente sei „kein Riester 2.0“, sondern ein gemeinsamer Ertragsbaustein. Die Junge Gruppe fordert ein echtes Gesetz statt einer Absichtserklärung." },
      { akteur: "SPD", kurz: "SPD", gruppe: "Politik", haltung: 1, text: "Bernd Rützel spricht von einem zukunftsweisenden Ergebnis. Die Arbeitsministerin räumte aber ein, dass einzelne Punkte für die SPD schwer zu akzeptieren seien." },
      { akteur: "Grüne", kurz: "Grüne", gruppe: "Politik", haltung: 0, text: "Mehr Kapitaldeckung finden sie gut, kritisieren aber, dass das Rentenniveau nicht bei 48 % bleibt und Altersarmut kaum angegangen wird." },
      { akteur: "AfD", kurz: "AfD", gruppe: "Politik", haltung: 0, text: "Sieht Kapitalkonten nach schwedischem Vorbild als eigene Idee, kritisiert aber längeres Arbeiten und höhere Beiträge." },
      { akteur: "Die Linke", kurz: "Linke", gruppe: "Politik", haltung: -2, text: "Wirft der Regierung vor, mit der Rente „an der Börse zu zocken“." },
      { akteur: "Arbeitgeber (BDA)", kurz: "Arbeitgeber", gruppe: "Verbände", haltung: -1, text: "Begrüßen den Reformwillen, lehnen die Pflicht-Kapitalrente aber als zusätzliche Belastung ab." },
      { akteur: "Gewerkschaften (Verdi, IMK)", kurz: "Gewerkschaften", gruppe: "Verbände", haltung: -1, text: "Wer in den 2030er und 2040er Jahren in Rente geht, habe wenig davon. Das IMK warnt vor Kosten für Wachstum und Jobs." },
      { akteur: "Sozialverbände (SoVD, VdK)", kurz: "Sozialverbände", gruppe: "Verbände", haltung: -1, text: "„Kein Allheilmittel“ – man solle nicht zu viele Hoffnungen in die Kapitalrente setzen." },
      { akteur: "Martin Werding (Sachverständigenrat)", kurz: "Werding", gruppe: "Wissenschaft", haltung: 2, text: "Kapitaldeckung sei der einzige Weg zu einem höheren Versorgungsniveau." },
      { akteur: "DIW (Fratzscher, Haan)", kurz: "DIW", gruppe: "Wissenschaft", haltung: 1, text: "Ein kluges Element und ein „guter Aufschlag“ – das Gesamtpaket sei aber zu vorsichtig." },
      { akteur: "OECD", kurz: "OECD", gruppe: "Wissenschaft", haltung: 2, text: "Befürwortet Kapitaldeckung wegen der guten Erfahrungen in Schweden." },
      { akteur: "Peter Bofinger (Kommission)", kurz: "Bofinger", gruppe: "Wissenschaft", haltung: -1, text: "Nennt die Kapitalrente das Hauptproblem des Kompromisses – wegen der Doppelbelastung in der Übergangszeit." }
    ],
    urteil: {
      pro: [
        "Das Rentenniveau soll langfristig spürbar steigen.",
        "Auch Menschen, die bisher nicht am Kapitalmarkt sparen, profitieren.",
        "Die Kosten wären sehr niedrig."
      ],
      contra: [
        "Junge Menschen zahlen doppelt: für die heutigen Renten und für ihr eigenes Kapital.",
        "Kursschwankungen am Aktienmarkt.",
        "Die Politik könnte das Geld zweckentfremden – Schutzregeln sollen das verhindern.",
        "Die Wirkung zeigt sich erst nach Jahren bis Jahrzehnten."
      ],
      fazit: "Die Kapitalrente wäre der erste Schritt zu einer verpflichtenden Kapitaldeckung in der gesetzlichen Rente. Ob sie hält, was sie verspricht, entscheidet sich an der Ausgestaltung im Gesetz 2027."
    }
  },

  {
    id: "lebenserwartung",
    titel: "Rentenalter an die Lebenserwartung koppeln",
    frage: "Länger leben, länger arbeiten?",
    autorin: "Sarah Tang",
    stand: "12. November 2026",
    status: "Empfehlung der Rentenkommission – Kabinettsbeschluss 2027",
    pdf: { datei: "dossiers/Fachdossier-Rentenalter-Lebenserwartung.pdf", groesse: "190 KB" },
    kurz: "Nach 2031 soll das Rentenalter nicht mehr per Einzelgesetz festgelegt werden, sondern automatisch mit der Lebenserwartung steigen.",
    fakten: [
      { wert: "2 : 1", label: "Gewonnene Lebenszeit: zwei Teile Arbeit, ein Teil Rente" },
      { wert: "67,5", label: "Jahre Rentenalter bis 2041 nach aktueller Prognose" },
      { wert: "69", label: "Jahre für den Jahrgang 2004 laut einer Modellrechnung" },
      { wert: "3 Jahre", label: "Zeitfenster für den Renteneintritt bleibt" }
    ],
    ablauf: [
      "Heute gilt die Rente mit 67 für alle ab Jahrgang 1964. Bisher hat die Politik das Rentenalter immer wieder von Fall zu Fall neu festgelegt.",
      "Empfehlung 5 der Rentenkommission: Steigt die Lebenserwartung nach 2031 weiter, wird die Zusatzzeit im Verhältnis 2:1 auf Arbeit und Rente verteilt.",
      "Stagniert die Lebenserwartung, steigt das Rentenalter nicht weiter. Die Daten sollen regelmäßig überprüft werden. Eine Rente mit 70 ist ausdrücklich nicht das Ziel.",
      "Für Menschen mit langen Beitragszeiten und gesundheitlichen Einschränkungen ist eine Schutzrente geplant."
    ],
    grafik: {
      typ: "aufteilung",
      titel: "Ein Jahr mehr Leben – wie wird es verteilt?",
      text: "Beispiel der Rentenversicherung: Steigt die Lebenserwartung um ein Jahr, arbeitet man acht Monate länger und bekommt vier Monate länger Rente.",
      arbeit: 8,
      rente: 4,
      notiz: "Die Lebenserwartung hängt stark vom Einkommen ab: Laut DIW wuchs der Unterschied zwischen den obersten und untersten Lohngruppen über die Jahrgänge von vier auf sieben Jahre."
    },
    positionen: [
      { akteur: "Rentenkommission und Bundesregierung", kurz: "Regierung", gruppe: "Politik", haltung: 2, text: "Das Rentenalter soll an Daten gebunden werden, statt von Wahl zu Wahl neu verhandelt zu werden." },
      { akteur: "SPD und CDU (Annika Klose, Gitta Connemann)", kurz: "Koalition", gruppe: "Politik", haltung: 2, text: "Ohne Strukturreformen würde das Rentenniveau sinken und die Beiträge steigen. Gefordert wird ein „Gesamtanlauf“." },
      { akteur: "Jusos (Philipp Türmer)", kurz: "Jusos", gruppe: "Politik", haltung: -2, text: "Nennt die Kopplung ungerecht." },
      { akteur: "Manuela Schwesig (SPD)", kurz: "Schwesig", gruppe: "Politik", haltung: -1, text: "Lehnt eine Eins-zu-eins-Umsetzung ab und kritisiert die Kopplung." },
      { akteur: "Die Linke", kurz: "Linke", gruppe: "Politik", haltung: -2, text: "Bewertet den Reformentwurf durchweg negativ." },
      { akteur: "Versicherungswirtschaft (GDV)", kurz: "GDV", gruppe: "Verbände", haltung: 2, text: "Ein Mittel, um die gesetzliche Rente langfristig zu stabilisieren." },
      { akteur: "DGB (Yasmin Fahimi)", kurz: "DGB", gruppe: "Verbände", haltung: -2, text: "Je höher das Rentenalter, desto größer die Gruppe, die es gesundheitlich nicht schafft." },
      { akteur: "Verdi", kurz: "Verdi", gruppe: "Verbände", haltung: -2, text: "Übt scharfe Kritik an der Kopplung." },
      { akteur: "Sachverständigenrat („Wirtschaftsweise“)", kurz: "Wirtschaftsweise", gruppe: "Wissenschaft", haltung: 2, text: "Ein Kernelement jeder Rentenreform, am besten zusammen mit mehr Kapitaldeckung." }
    ],
    urteil: {
      kriterien: [
        { name: "Finanzierbarkeit", bewertung: "wirksam, aber nicht ausreichend", text: "Die Rentenkasse wird entlastet, der Effekt kommt aber spät: Bis 2041 geht es nur um ein halbes Jahr." },
        { name: "Generationengerechtigkeit", bewertung: "im Prinzip gerecht, aber die Last liegt bei den Jungen", text: "Die 2:1-Regel lässt der Rentenphase einen Anteil. Trotzdem rechnet das Modell schon für Jahrgang 2004 mit 69." },
        { name: "Schutz vor Altersarmut", bewertung: "nur mit Ausgleich akzeptabel", text: "Wer wenig verdient, lebt im Schnitt kürzer – für diese Menschen wirkt ein höheres Rentenalter wie eine Rentenkürzung." },
        { name: "Umsetzbarkeit", bewertung: "umsetzbar, aber umstritten", text: "Ein fester Mechanismus schafft Planbarkeit. Gut ist, dass bei stagnierender Lebenserwartung nichts weiter steigt." }
      ],
      fazit: "Ein sinnvoller und im Grundsatz gerechter Baustein – aber nur zusammen mit anderen Reformen und nur dann sozial vertretbar, wenn Menschen mit belastenden Berufen und kürzerer Lebenserwartung einen Ausgleich bekommen. Für uns heißt das: Mit 67 sollten wir nicht fest rechnen."
    }
  }
];

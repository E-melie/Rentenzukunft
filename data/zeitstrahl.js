// Zeitstrahl der Rentengeschichte
// Jede Station: jahr (Anzeige), titel, kurz (1 Satz), text (Absätze), kennzahl {wert, label},
// fuerDich (was heißt das für junge Menschen), quellen [Nummern aus data/quellen.js]
// Ein Eintrag mit sprung:true wird als Zeitsprung zwischen zwei Stationen gezeichnet.
window.ZEITSTRAHL = [
  {
    id: "bismarck",
    jahr: "1889",
    titel: "Die erste Rente",
    kurz: "Bismarcks Invaliditäts- und Altersversicherung – Rente ab 70.",
    text: [
      "Am 22. Juni 1889 beschließt der Reichstag das „Gesetz betreffend die Invaliditäts- und Altersversicherung“. Ab dem 1. Januar 1891 gibt es damit erstmals eine gesetzliche Rente für Arbeiter.",
      "Der Beitrag liegt bei rund zwei Prozent des Lohns, Arbeiter und Arbeitgeber zahlen je die Hälfte, dazu kommt ein Zuschuss vom Staat. Die Altersrente gibt es ab 70 und nach mindestens 30 Beitragsjahren – ein Alter, das damals nur wenige erreichten. Gedacht war sie als Zuschuss zum Lebensunterhalt, nicht als volles Einkommen.",
      "Das Geld wurde angespart und angelegt (Kapitaldeckung). Genau das wird später zum Problem."
    ],
    kennzahl: { wert: "70", label: "Jahre Rentenalter" },
    fuerDich: "Die Grundidee – Beschäftigte und Arbeitgeber zahlen gemeinsam ein – gilt bis heute.",
    quellen: [1]
  },
  {
    id: "sprung",
    sprung: true,
    jahr: "1891 – 1957",
    titel: "66 Jahre im Zeitraffer",
    text: "1916 sinkt das Rentenalter auf 65. Zwei Weltkriege, die Inflation von 1923 und die Währungsreform 1948 vernichten große Teile des angesparten Rentenkapitals – ein Grund, warum die Rente 1957 ganz neu gedacht wird."
  },
  {
    id: "dynamisch",
    jahr: "1957",
    titel: "Die dynamische Rente",
    kurz: "Umlageverfahren und Generationenvertrag: Renten wachsen mit den Löhnen.",
    text: [
      "Unter Kanzler Konrad Adenauer wird die Rente 1957 grundlegend reformiert. Statt Geld anzusparen, finanzieren die Beiträge der Arbeitenden direkt die Renten der heutigen Rentnerinnen und Rentner – das Umlageverfahren.",
      "Neu ist auch: Die Renten sind „dynamisch“, sie steigen mit den Löhnen. Auf einen Schlag wachsen die Renten um durchschnittlich rund 60 Prozent. Seitdem spricht man vom Generationenvertrag.",
      "Das System funktioniert gut, solange viele Beitragszahlende auf wenige Rentner kommen – Anfang der 1960er waren es sechs pro Altersrentner."
    ],
    kennzahl: { wert: "6 : 1", label: "Beitragszahlende pro Rentner (1962)" },
    fuerDich: "Was du später einzahlst, landet nicht auf einem Konto für dich, sondern finanziert die Renten von heute.",
    quellen: [18, 9]
  },
  {
    id: "riester",
    jahr: "2001",
    titel: "Die Riester-Rente",
    kurz: "Staatlich geförderte private Vorsorge – weil die gesetzliche Rente allein nicht mehr reichen soll.",
    text: [
      "Mit dem Altersvermögensgesetz von Arbeitsminister Walter Riester wird ab 2002 private Altersvorsorge mit Zulagen und Steuervorteilen gefördert. Gleichzeitig wird der Anstieg der gesetzlichen Renten gebremst.",
      "Wer 4 Prozent seines Vorjahresbruttos (inklusive Zulagen) einzahlt, bekommt die volle Förderung. Die Verträge gelten aber vielen als teuer und renditeschwach, weil die Beiträge garantiert sein mussten.",
      "Ab 2027 wird Riester für neue Verträge durch das Altersvorsorgedepot abgelöst; bestehende Verträge laufen weiter."
    ],
    kennzahl: { wert: "4 %", label: "Eigenbeitrag für volle Förderung" },
    fuerDich: "Zum ersten Mal sagt der Staat klar: Neben der gesetzlichen Rente brauchst du eine zweite Säule.",
    quellen: [10, 11, 19]
  },
  {
    id: "nachhaltigkeit",
    jahr: "2004",
    titel: "Der Nachhaltigkeitsfaktor",
    kurz: "Mehr Rentner pro Beitragszahler? Dann steigen die Renten langsamer.",
    text: [
      "Das RV-Nachhaltigkeitsgesetz baut einen neuen Faktor in die Rentenformel ein: Er vergleicht, wie viele Rentner auf wie viele Beitragszahlende kommen.",
      "Verschiebt sich das Verhältnis, steigen die Renten weniger stark. Die Lasten des demografischen Wandels werden so zwischen Jung und Alt geteilt, statt nur über höhere Beiträge abgefangen zu werden.",
      "Seit 2019 wird der Faktor durch die Haltelinie praktisch ausgehebelt. Die Rentenkommission empfiehlt 2026, ihn wieder einzuführen."
    ],
    kennzahl: { wert: "Rentner ÷ Zahler", label: "fließt in jede Rentenerhöhung ein" },
    fuerDich: "Der Faktor schützt deine Generation davor, die Kosten der Alterung ganz allein über Beiträge zu tragen.",
    quellen: [3]
  },
  {
    id: "rente67",
    jahr: "2007",
    titel: "Rente mit 67",
    kurz: "Das Rentenalter steigt von 2012 bis 2031 schrittweise auf 67.",
    text: [
      "Der Bundestag beschließt 2007, die Regelaltersgrenze schrittweise von 65 auf 67 Jahre anzuheben. Die Anhebung beginnt 2012 und ist 2031 abgeschlossen.",
      "Für alle, die 1964 oder später geboren sind, gilt die Rente mit 67. Begründung: Wir leben länger und beziehen deshalb auch länger Rente."
    ],
    kennzahl: { wert: "67", label: "Jahre für alle ab Jahrgang 1964" },
    fuerDich: "Nach heutigem Recht gilt für dich 67 – die Rentenreform 2026 will das aber ab 2032 an die Lebenserwartung koppeln.",
    quellen: [3, 21]
  },
  {
    id: "haltelinie",
    jahr: "2025",
    titel: "Haltelinie bis 2031",
    kurz: "Das Rentenniveau wird bis 2031 bei 48 Prozent festgeschrieben.",
    text: [
      "Schon 2018 führte die Regierung eine „doppelte Haltelinie“ ein: Rentenniveau mindestens 48 Prozent, Beitragssatz höchstens 20 Prozent – befristet bis 2025.",
      "Mit dem Rentenpaket 2025 verlängert die schwarz-rote Koalition die Haltelinie für das Rentenniveau bis 2031. Der Bundestag stimmt am 5. Dezember 2025 zu, der Bundesrat am 19. Dezember. Ohne Haltelinie wäre das Rentenniveau bis 2031 voraussichtlich auf 47 Prozent gesunken.",
      "Im selben Paket: die Mütterrente III und die Aktivrente. Die Mehrkosten trägt der Bund aus Steuermitteln."
    ],
    kennzahl: { wert: "48 %", label: "Rentenniveau, garantiert bis 2031" },
    fuerDich: "Die Garantie kostet Steuergeld – das zahlen auch künftige Generationen mit. Und nach 2031 ist die Frage wieder offen.",
    quellen: [4, 5]
  },
  {
    id: "kommission",
    jahr: "2026",
    titel: "Die Rentenkommission",
    kurz: "13 Fachleute legen 33 Empfehlungen für die Rente nach 2031 vor.",
    text: [
      "Im Januar 2026 nimmt die Alterssicherungskommission unter Vorsitz von Frank-Jürgen Weise ihre Arbeit auf. Am 23. Juni 2026 übergibt sie ihren Bericht mit 33 Empfehlungen an Kanzler Merz.",
      "Die wichtigsten: Das Rentenalter soll nach 2031 an die Lebenserwartung gekoppelt werden – jedes zusätzliche Lebensjahr wird im Verhältnis 2:1 aufgeteilt, also acht Monate länger arbeiten und vier Monate länger Rente. Dazu kommt eine verpflichtende Kapitalrente nach schwedischem Vorbild: je 1 Prozent des Bruttolohns von Beschäftigten und Arbeitgebern, angelegt am Aktienmarkt. Die abschlagsfreie Rente nach 45 Jahren soll wegfallen, der Nachhaltigkeitsfaktor zurückkommen.",
      "Außerdem sollen Abgeordnete und Selbstständige einzahlen. Die Regierung kündigt an, alle 33 Empfehlungen umzusetzen."
    ],
    kennzahl: { wert: "33", label: "Empfehlungen" },
    fuerDich: "Fast jede Empfehlung betrifft vor allem deine Generation: wie lange du arbeitest und ob ein Teil deiner Beiträge am Aktienmarkt angelegt wird.",
    quellen: [6, 7, 20, 21]
  },
  {
    id: "aktuell",
    jahr: "2026/27",
    titel: "Was gerade passiert",
    kurz: "Neue private Vorsorge, Frühstart-Rente und die große Rentenreform.",
    text: [],
    liste: [
      { datum: "Jan. 2026", text: "Aktivrente: Wer nach dem Rentenalter weiterarbeitet, darf bis zu 2.000 € im Monat steuerfrei verdienen." },
      { datum: "Mai 2026", text: "Riester-Nachfolger beschlossen: Ab 1. Januar 2027 gibt es das geförderte Altersvorsorgedepot – ohne Garantiezwang, mit Fonds und ETFs, bis zu 540 € Zulage im Jahr und 200 € Bonus für alle, die vor dem 25. Geburtstag abschließen." },
      { datum: "Nov. 2026", text: "Frühstart-Rente: Nach dem Bundestag stimmt am 20. November auch der Bundesrat zu. Kinder ab Jahrgang 2020 bekommen ab 2027 vom Staat 10 € im Monat in ein Depot." },
      { datum: "Nov. 2026", text: "Rentenversicherungsbericht: Der Beitrag bleibt 2027 bei 18,6 %, für 2028 werden 19,8 % erwartet. Ohne Reform sinkt das Rentenniveau bis 2040 auf 46,4 %." },
      { datum: "Dez. 2026", text: "Koalitionskompromiss zur Rentenreform: Rentenalter ab 2032 alle zehn Jahre plus sechs Monate (67,5 Jahre im Jahr 2042). Die Rente nach 45 Beitragsjahren bleibt, der Vorteil schrumpft bis 2047 von 24 auf 12 Monate. Minijobs werden ab 2028 rentenversicherungspflichtig." },
      { datum: "8. Dez. 2026", text: "Die Koalition verschiebt den Kabinettsbeschluss ins Jahr 2027. Die Kapitalrente soll nun Teil des Gesamtpakets werden, ihr Start zum 1. Januar 2028 wird zugesagt. Bis zum Beschluss gilt das heutige Recht." }
    ],
    kennzahl: { wert: "noch offen", label: "Stand: 16. Dezember 2026" },
    fuerDich: "Die Reform ist noch nicht beschlossen. Bis Bundestag und Bundesrat abstimmen, kann sich vieles ändern – es lohnt sich, dranzubleiben.",
    quellen: [8, 12, 13, 14, 15, 25, 2, 19, 20]
  }
];

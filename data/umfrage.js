// Umfrage zum Thema Rente – Rohdaten (eine Zeile pro befragter Person)
// Erhebung im Dezember 2026, drei Bögen. Bogen 1: Haken = Ja, Strich = Nein.
// Felder: alter | beschaeftigt (F1) | etf (F2) | rentenalter (F3) | zuversicht (F4, Skala 1–10) | notiz (optional)
window.UMFRAGE = {
 "titel": "Umfrage zum Thema Rente",
 "datum": "2026-12",
 "n": 81,
 "hinweis": "Bogen 1: Haken = Ja, Strich = Nein. Zuversicht 0 wurde auf 1 gesetzt (Skala 1–10). „ka >70“ als 71 und „55/60“ als 57,5 gewertet.",
 "antworten": [
  {
   "id": 1,
   "bogen": "1",
   "nr": 1,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Nein",
   "rentenalter": 67,
   "zuversicht": 2
  },
  {
   "id": 2,
   "bogen": "1",
   "nr": 2,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 5
  },
  {
   "id": 3,
   "bogen": "1",
   "nr": 3,
   "alter": 17,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 2
  },
  {
   "id": 4,
   "bogen": "1",
   "nr": 4,
   "alter": 17,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 69,
   "zuversicht": 2
  },
  {
   "id": 5,
   "bogen": "1",
   "nr": 5,
   "alter": 17,
   "beschaeftigt": "Nein",
   "etf": "Nein",
   "rentenalter": 70,
   "zuversicht": 2
  },
  {
   "id": 6,
   "bogen": "1",
   "nr": 6,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 3
  },
  {
   "id": 7,
   "bogen": "1",
   "nr": 7,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 3
  },
  {
   "id": 8,
   "bogen": "1",
   "nr": 8,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 2
  },
  {
   "id": 9,
   "bogen": "1",
   "nr": 9,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 80,
   "zuversicht": 1,
   "notiz": "Original: 0 (auf Skalenminimum 1 gesetzt)"
  },
  {
   "id": 10,
   "bogen": "1",
   "nr": 10,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Nein",
   "rentenalter": 69,
   "zuversicht": 1
  },
  {
   "id": 11,
   "bogen": "1",
   "nr": 11,
   "alter": 19,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 1
  },
  {
   "id": 12,
   "bogen": "1",
   "nr": 12,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 69,
   "zuversicht": 4
  },
  {
   "id": 13,
   "bogen": "1",
   "nr": 13,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 1,
   "notiz": "Original: 0 (auf Skalenminimum 1 gesetzt)"
  },
  {
   "id": 14,
   "bogen": "1",
   "nr": 14,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 1,
   "notiz": "Original: 0 (auf Skalenminimum 1 gesetzt)"
  },
  {
   "id": 15,
   "bogen": "1",
   "nr": 15,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 7
  },
  {
   "id": 16,
   "bogen": "1",
   "nr": 16,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 72,
   "zuversicht": 3
  },
  {
   "id": 17,
   "bogen": "1",
   "nr": 17,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 68,
   "zuversicht": 2
  },
  {
   "id": 18,
   "bogen": "1",
   "nr": 18,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 2
  },
  {
   "id": 19,
   "bogen": "2",
   "nr": 1,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 10
  },
  {
   "id": 20,
   "bogen": "2",
   "nr": 2,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 7
  },
  {
   "id": 21,
   "bogen": "2",
   "nr": 3,
   "alter": 19,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 4.8
  },
  {
   "id": 22,
   "bogen": "2",
   "nr": 4,
   "alter": 20,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 60,
   "zuversicht": 5
  },
  {
   "id": 23,
   "bogen": "2",
   "nr": 5,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 3
  },
  {
   "id": 24,
   "bogen": "2",
   "nr": 6,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Nein",
   "rentenalter": 60,
   "zuversicht": 3
  },
  {
   "id": 25,
   "bogen": "2",
   "nr": 7,
   "alter": 19,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 71,
   "zuversicht": 2,
   "notiz": "Original: „ka >70“ (als 71 gewertet)"
  },
  {
   "id": 26,
   "bogen": "2",
   "nr": 8,
   "alter": 19,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 4
  },
  {
   "id": 27,
   "bogen": "2",
   "nr": 9,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 4
  },
  {
   "id": 28,
   "bogen": "2",
   "nr": 10,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 2
  },
  {
   "id": 29,
   "bogen": "2",
   "nr": 11,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 67,
   "zuversicht": 2
  },
  {
   "id": 30,
   "bogen": "2",
   "nr": 12,
   "alter": 20,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 4
  },
  {
   "id": 31,
   "bogen": "2",
   "nr": 13,
   "alter": 20,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 60,
   "zuversicht": 4
  },
  {
   "id": 32,
   "bogen": "2",
   "nr": 14,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 3
  },
  {
   "id": 33,
   "bogen": "2",
   "nr": 15,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 57.5,
   "zuversicht": 6,
   "notiz": "Original: „55/60“ (als 57,5 gewertet)"
  },
  {
   "id": 34,
   "bogen": "2",
   "nr": 16,
   "alter": 19,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 3
  },
  {
   "id": 35,
   "bogen": "2",
   "nr": 17,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 50,
   "zuversicht": 1
  },
  {
   "id": 36,
   "bogen": "2",
   "nr": 18,
   "alter": 20,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 2
  },
  {
   "id": 37,
   "bogen": "3",
   "nr": 1,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 4
  },
  {
   "id": 38,
   "bogen": "3",
   "nr": 2,
   "alter": 19,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 60,
   "zuversicht": 7
  },
  {
   "id": 39,
   "bogen": "3",
   "nr": 3,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 90,
   "zuversicht": 8
  },
  {
   "id": 40,
   "bogen": "3",
   "nr": 4,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 5
  },
  {
   "id": 41,
   "bogen": "3",
   "nr": 5,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 4
  },
  {
   "id": 42,
   "bogen": "3",
   "nr": 6,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 65,
   "zuversicht": 4
  },
  {
   "id": 43,
   "bogen": "3",
   "nr": 7,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 75,
   "zuversicht": 2
  },
  {
   "id": 44,
   "bogen": "3",
   "nr": 8,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 72,
   "zuversicht": 2
  },
  {
   "id": 45,
   "bogen": "3",
   "nr": 9,
   "alter": 19,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 2
  },
  {
   "id": 46,
   "bogen": "3",
   "nr": 10,
   "alter": 20,
   "beschaeftigt": "Ein bisschen",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 1
  },
  {
   "id": 47,
   "bogen": "3",
   "nr": 11,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 7
  },
  {
   "id": 48,
   "bogen": "3",
   "nr": 12,
   "alter": 21,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 2
  },
  {
   "id": 49,
   "bogen": "3",
   "nr": 13,
   "alter": 21,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 3
  },
  {
   "id": 50,
   "bogen": "3",
   "nr": 14,
   "alter": 21,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 1
  },
  {
   "id": 51,
   "bogen": "3",
   "nr": 15,
   "alter": 20,
   "beschaeftigt": "Ein bisschen",
   "etf": "Teilweise",
   "rentenalter": 67,
   "zuversicht": 4
  },
  {
   "id": 52,
   "bogen": "3",
   "nr": 16,
   "alter": 21,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 60,
   "zuversicht": 2
  },
  {
   "id": 53,
   "bogen": "3",
   "nr": 17,
   "alter": 20,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 1
  },
  {
   "id": 54,
   "bogen": "3",
   "nr": 18,
   "alter": 21,
   "beschaeftigt": "Ein bisschen",
   "etf": "Teilweise",
   "rentenalter": 67,
   "zuversicht": 3
  },
  {
   "id": 55,
   "bogen": "3",
   "nr": 19,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 56,
   "bogen": "3",
   "nr": 20,
   "alter": 20,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 67,
   "zuversicht": 5
  },
  {
   "id": 57,
   "bogen": "3",
   "nr": 21,
   "alter": 20,
   "beschaeftigt": "Ja",
   "etf": "Teilweise",
   "rentenalter": 60,
   "zuversicht": 1
  },
  {
   "id": 58,
   "bogen": "3",
   "nr": 22,
   "alter": 20,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 3
  },
  {
   "id": 59,
   "bogen": "3",
   "nr": 23,
   "alter": 21,
   "beschaeftigt": "Ein bisschen",
   "etf": "Nein",
   "rentenalter": 75,
   "zuversicht": 4
  },
  {
   "id": 60,
   "bogen": "3",
   "nr": 24,
   "alter": 19,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 40,
   "zuversicht": 9
  },
  {
   "id": 61,
   "bogen": "3",
   "nr": 25,
   "alter": 17,
   "beschaeftigt": "Nein",
   "etf": "Nein",
   "rentenalter": 80,
   "zuversicht": 2
  },
  {
   "id": 62,
   "bogen": "3",
   "nr": 26,
   "alter": 17,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 67,
   "zuversicht": 3
  },
  {
   "id": 63,
   "bogen": "3",
   "nr": 27,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 65,
   "zuversicht": 3
  },
  {
   "id": 64,
   "bogen": "3",
   "nr": 28,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 66,
   "zuversicht": 4
  },
  {
   "id": 65,
   "bogen": "3",
   "nr": 29,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 5
  },
  {
   "id": 66,
   "bogen": "3",
   "nr": 30,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 5
  },
  {
   "id": 67,
   "bogen": "3",
   "nr": 31,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 6
  },
  {
   "id": 68,
   "bogen": "3",
   "nr": 32,
   "alter": 16,
   "beschaeftigt": "Nein",
   "etf": "Teilweise",
   "rentenalter": 70,
   "zuversicht": 8
  },
  {
   "id": 69,
   "bogen": "3",
   "nr": 33,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 60,
   "zuversicht": 4
  },
  {
   "id": 70,
   "bogen": "3",
   "nr": 34,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Teilweise",
   "rentenalter": 68,
   "zuversicht": 4
  },
  {
   "id": 71,
   "bogen": "3",
   "nr": 35,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 68,
   "zuversicht": 2
  },
  {
   "id": 72,
   "bogen": "3",
   "nr": 36,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Teilweise",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 73,
   "bogen": "3",
   "nr": 37,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Nein",
   "rentenalter": 70,
   "zuversicht": 3
  },
  {
   "id": 74,
   "bogen": "3",
   "nr": 38,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 75,
   "bogen": "3",
   "nr": 39,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Teilweise",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 76,
   "bogen": "3",
   "nr": 40,
   "alter": 18,
   "beschaeftigt": "Ja",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 77,
   "bogen": "3",
   "nr": 41,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 78,
   "bogen": "3",
   "nr": 42,
   "alter": 18,
   "beschaeftigt": "Ein bisschen",
   "etf": "Ja",
   "rentenalter": 65,
   "zuversicht": 2
  },
  {
   "id": 79,
   "bogen": "3",
   "nr": 43,
   "alter": 16,
   "beschaeftigt": "Ja",
   "etf": "Nein",
   "rentenalter": 70,
   "zuversicht": 6
  },
  {
   "id": 80,
   "bogen": "3",
   "nr": 44,
   "alter": 16,
   "beschaeftigt": "Ja",
   "etf": "Nein",
   "rentenalter": 70,
   "zuversicht": 6
  },
  {
   "id": 81,
   "bogen": "3",
   "nr": 45,
   "alter": 18,
   "beschaeftigt": "Nein",
   "etf": "Ja",
   "rentenalter": 70,
   "zuversicht": 7.5
  }
 ]
};

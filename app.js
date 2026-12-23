
(function () {
  'use strict';

  /* ---------- Schulungsinhalt: 10 Tage, 40 Module à 45 Minuten ---------- */
  const DAYS = [
    { t: 'Alltagsbegleitung und Betreuung', g: 'house', mods: [
      ['Was ist Alltagsbegleitung?', 'Du kannst erklären, was Alltagsbegleitung ausmacht, wo sie stattfindet und wo die Grenze zur Pflege verläuft.'],
      ['Was ist Betreuung – Arten & Leistungen von Betreuung', 'Du kennst die Arten und Leistungen von Betreuung und kannst Betreuung, Pflege und Hauswirtschaft voneinander unterscheiden.'],
      ['Grundhaltung der Betreuungsarbeit', 'Du verstehst, was Wertschätzung, Empathie und Echtheit in der täglichen Arbeit bedeuten, und erkennst sie in konkreten Situationen wieder.'],
      ['Betreuungsleistungen nach § 45 SGB XI', 'Du kannst Pflegegeld, Pflegesachleistung, Entlastungsbetrag und Kombileistung auseinanderhalten und weißt, welche Leistung wofür gedacht ist.']
    ]},
    { t: 'Recht, Alter und Erkrankungen', g: 'doc', mods: [
      ['Rechtliche Rahmenbedingungen', 'Du kennst die acht Artikel der Pflege-Charta und weißt, was sie für dein Verhalten im Einsatz bedeuten.'],
      ['Das Alter und altersbedingte Veränderungen', 'Du kannst beschreiben, was beim Älterwerden im Körper passiert, und unterscheidest kalendarisches, biologisches, soziales und funktionales Alter.'],
      ['Behinderungen und Einschränkungen', 'Du kennst die Formen von Behinderung und weißt, wie du Menschen mit körperlichen, sensorischen oder kognitiven Einschränkungen begegnest.'],
      ['Chronische Erkrankungen', 'Du kennst die häufigsten chronischen Erkrankungen im Alter – von Asthma und COPD über Herzinsuffizienz bis zum Schlaganfall – und ihre Anzeichen.']
    ]},
    { t: 'Erkrankungen verstehen', g: 'heart', mods: [
      ['Psychische Erkrankungen', 'Du erkennst Anzeichen von Depression und von Alkohol- oder Medikamentenmissbrauch und weißt, wie du im Alltag angemessen darauf reagierst.'],
      ['Demenz', 'Du kennst die Formen und Schweregrade der Demenz und weißt, wie du den Alltag mit betroffenen Menschen gestaltest.'],
      ['Parkinson/Bewegungsapparat', 'Du weißt, wie sich Parkinson äußert, und kennst die häufigsten Erkrankungen des Bewegungsapparats.'],
      ['Diabetes Mellitus', 'Du verstehst den Unterschied zwischen Typ 1 und Typ 2, erkennst typische Symptome und weißt, worauf du im Alltag achtest.']
    ]},
    { t: 'Aktivierung, Krisen und Kommunikation', g: 'bulb', mods: [
      ['Zusätzliche Betreuung & Aktivierung von pflegebedürftigen Menschen', 'Du kennst die Aufgaben zusätzlicher Betreuungskräfte nach § 53c SGB XI und die Anforderungen an die Qualifikation.'],
      ['Umgang mit Hilfsmitteln', 'Du kennst die Rollatortypen und kannst eine betreute Person sicher im Umgang damit begleiten.'],
      ['Umgang mit akuten Krisen & Notfallsituationen', 'Du kennst die Vitalwerte, setzt einen Notruf richtig ab und beherrschst stabile Seitenlage und Wiederbelebung.'],
      ['Verbale & nonverbale Kommunikation', 'Du weißt, wie du verständlich sprichst und Körpersprache liest – auch bei Menschen mit Demenz.']
    ]},
    { t: 'Kommunikation und Konflikte', g: 'chat', mods: [
      ['Das Kommunikationsquadrat', 'Du kannst die vier Seiten einer Nachricht unterscheiden und Rückmeldungen so geben, dass sie ankommen.'],
      ['Konflikte & Konfliktmanagement – Grundlagen', 'Du erkennst, wie Konflikte entstehen, welche Arten es gibt und woran du sie frühzeitig bemerkst.'],
      ['Konflikte & Konfliktmanagement – Ansätze zur Lösung von Konflikten', 'Du kannst einen Konflikt einordnen und ihn mit einem festen Ablauf Schritt für Schritt entschärfen.'],
      ['Schwierige Gespräche & Verhaltensauffälligkeiten', 'Du behältst in schwierigen Gesprächen die Ruhe und kennst Techniken, um Situationen zu deeskalieren.']
    ]},
    { t: 'Angehörige, Konzepte und Versicherung', g: 'bucket', mods: [
      ['Situation pflegender Angehöriger', 'Du verstehst, unter welchem Druck pflegende Angehörige stehen, und weißt, welche Entlastung es für sie gibt.'],
      ['Betreuungskonzepte und -methoden', 'Du kennst Validation, Basale Stimulation, Snoezelen und die 10-Minuten-Aktivierung und weißt, wann welche Methode passt.'],
      ['Rolle der Helfenden – Der Handlungsauftrag', 'Du kennst deinen Handlungsauftrag und findest die Balance zwischen dem Wohl der betreuten Person und deinen Aufgaben.'],
      ['Renten-, Pflege- & Krankenversicherung', 'Du findest dich im Sozialversicherungssystem zurecht und kannst erklären, wie Pflegegrade festgestellt werden.']
    ]},
    { t: 'Selbstmanagement und Begleitung', g: 'shield', mods: [
      ['Selbstmanagement & Selbstpflege', 'Du kannst deine Aufgaben mit der Eisenhower-Matrix ordnen und kennst Wege, deine eigene Belastung im Blick zu behalten.'],
      ['Maßnahmen zur Betreuung, Begleitung & Struktur im Alltag: Das 3-Säulen-Modell', 'Du kannst einen Tag mit Bewegung, Struktur sowie Licht und Farbe so gestalten, dass er der betreuten Person guttut.'],
      ['Stressfreie Begleitung', 'Du verstehst, wie Stress entsteht, und kennst Strategien, um im Einsatz gelassen zu bleiben.'],
      ['Burnout & Helfersyndrom', 'Du erkennst die Phasen eines Burnouts und merkst rechtzeitig, wenn Helfen zur Belastung wird.']
    ]},
    { t: 'Dokumentation, Biographie und Hygiene', g: 'sun', mods: [
      ['Dokumentation', 'Du weißt, was du wo dokumentierst, wer dafür verantwortlich ist und worauf es dabei ankommt.'],
      ['Biographiearbeit', 'Du übst die Biographiearbeit praktisch im Rollenspiel mit einer Kollegin und lernst, was die betreute Person braucht.'],
      ['Grundlagen der Hygiene', 'Du kennst die Übertragungswege von Krankheitserregern und beherrschst die richtige Händehygiene.'],
      ['Grundlagen der Reinigung', 'Du kennst Schmutzarten, Reinigungsarten und Reinigungsverfahren und arbeitest dabei rückenschonend.']
    ]},
    { t: 'Reinigung und Pflege', g: 'cross', mods: [
      ['Reinigungs- & Pflegemittel', 'Du weißt, welches Mittel wofür geeignet ist, was darin steckt und wie du sicher damit umgehst.'],
      ['Reinigung & Pflege von Wohnräumen', 'Du kannst Räume in der richtigen Reihenfolge reinigen – von Abstauben und Feuchtwischen bis zur Grundreinigung.'],
      ['Reinigung im Sanitärbereich', 'Du reinigst Bad und WC hygienisch korrekt und weißt, welche Materialien keine Säure vertragen.'],
      ['Reinigung & Pflege ausgewählter Materialien', 'Du weißt, wie Glas, Keramik, Holz, Metall, Leder und Textilien richtig behandelt werden.']
    ]},
    { t: 'Textilien, Küche und Ernährung', g: 'check', mods: [
      ['Reinigung & Pflege von Textilien', 'Du wählst das passende Waschmittel, wäschst hygienisch und richtest einen guten Bügelarbeitsplatz ein.'],
      ['Ausbesserungsarbeiten', 'Du kannst Knöpfe und Aufhänger annähen und kleine Löcher stopfen.'],
      ['Küchen- & Lebensmittelhygiene', 'Du kennst die Regeln der Lebensmittelhygiene und erkennst Vorratsschädlinge im Haushalt.'],
      ['Ernährung im Alter', 'Du kennst die Ernährungsempfehlungen für ältere Menschen und weißt, wie sich eine Demenz auf Essen und Trinken auswirkt.']
    ]}
  ];

  /* ---------- Lernmaterial je Modul (Modulnummer → Themen). Format: {t: Thema, parts: [{s: Zwischenüberschrift, p: Text, ul: [Stichpunkte]}]} ---------- */
  const MATERIAL = window.SCHULUNG_DATA.MATERIAL;
  const IMGS = window.SCHULUNG_DATA.IMGS;
  const ILLU = window.SCHULUNG_DATA.ILLU;

  const MIN = 45;
  const MODS = [];
  DAYS.forEach(function (d, di) {
    d.mods.forEach(function (m) {
      const n = MODS.length + 1;
      MODS.push({ n: n, id: 'm' + String(n).padStart(2, '0'), day: di, title: m[0], goals: m.slice(1) });
    });
  });
  const TOTAL = MODS.length;

  /* ---------- Aufgaben: werden mit dem Lernmaterial je Modul ergänzt (Format: [Frage, [richtige Antwort, falsch, falsch], Erklärung]) ---------- */
  const QUIZ = [
  /* 1 */ [
    ["Welche Aufgabe gehört NICHT zur Alltagsbegleitung?", ["Medizinische Behandlungspflege, zum Beispiel eine Wunde versorgen", "Gemeinsam einkaufen gehen", "Zuhören und sich unterhalten"], "Alltagshelfer leisten keine medizinische Behandlungspflege. Dafür sind Pflegefachkräfte zuständig."],
    ["Für wen ist Alltagsbegleitung da?", ["Für die betreute Person und für ihre Angehörigen", "Nur für die betreute Person", "Nur für die Angehörigen"], "Alltagshelfer entlasten die pflegenden Angehörigen und fördern zugleich die betreute Person."]
  ],
  /* 2 */ [
    ["Was unterscheidet Betreuung von Pflege?", ["Betreuung richtet sich auf Alltag und Teilhabe, Pflege auf körperbezogene und medizinische Hilfe", "Betreuung findet nur im Heim statt, Pflege nur zu Hause", "Es gibt keinen Unterschied, beide Begriffe meinen dasselbe"], "Betreuung unterstützt den Alltag und die Teilhabe. Körperbezogene und medizinische Aufgaben gehören zur Pflege."],
    ["Was gehört zur hauswirtschaftlichen Versorgung?", ["Einkaufen, kochen und die Wohnung sauber halten", "Den Blutdruck messen", "Medikamente stellen"], "Die hauswirtschaftliche Versorgung umfasst die Arbeiten im Haushalt. Medizinische Aufgaben gehören nicht dazu."]
  ],
  /* 3 */ [
    ["Was bedeutet Empathie in der Betreuungsarbeit?", ["Sich in die Lage der anderen Person hineinversetzen, ohne die eigene Sicht aufzugeben", "Immer der gleichen Meinung sein wie die betreute Person", "Die eigenen Gefühle vollständig ausblenden"], "Empathie heißt mitfühlen, nicht mitleiden. Du bleibst dabei handlungsfähig."],
    ["Was ist mit Echtheit gemeint?", ["Dass dein Verhalten zu dem passt, was du wirklich denkst und fühlst", "Dass du immer gute Laune zeigst", "Dass du niemals Fehler zugibst"], "Echtheit bedeutet, sich nicht zu verstellen. Menschen spüren sehr genau, ob jemand aufrichtig ist."]
  ],
  /* 4 */ [
    ["Was ist der Entlastungsbetrag?", ["Ein monatlicher Betrag, mit dem zum Beispiel Betreuungs- und Haushaltsleistungen bezahlt werden können", "Eine einmalige Zahlung beim Umzug ins Pflegeheim", "Ein Zuschuss zur privaten Krankenversicherung"], "Der Entlastungsbetrag nach § 45b SGB XI steht monatlich zur Verfügung und kann für anerkannte Angebote im Alltag eingesetzt werden."],
    ["Was ist die Kombileistung?", ["Pflegegeld und Pflegesachleistung werden anteilig zusammen genutzt", "Zwei Pflegedienste arbeiten gleichzeitig", "Das Pflegegeld wird doppelt ausgezahlt"], "Wer nur einen Teil der Sachleistung nutzt, bekommt den Rest anteilig als Pflegegeld."]
  ],
  /* 5 */ [
    ["Wie viele Artikel hat die Pflege-Charta?", ["Acht", "Vier", "Zwölf"], "Die Pflege-Charta fasst die Rechte hilfe- und pflegebedürftiger Menschen in acht Artikeln zusammen."],
    ["Was besagt Artikel 2 der Pflege-Charta?", ["Jeder Mensch hat das Recht auf körperliche und seelische Unversehrtheit, Freiheit und Sicherheit", "Jeder Mensch hat Anspruch auf ein Einzelzimmer", "Jeder Mensch muss täglich an Gruppenangeboten teilnehmen"], "Artikel 2 schützt vor Gewalt, Zwang und Vernachlässigung – körperlich wie seelisch."]
  ],
  /* 6 */ [
    ["Was ist mit dem kalendarischen Alter gemeint?", ["Die Anzahl der gelebten Jahre", "Der Zustand des Körpers", "Die Rolle im sozialen Umfeld"], "Das kalendarische Alter zählt nur die Jahre. Über den Zustand eines Menschen sagt es wenig aus."],
    ["Eine 80-Jährige wandert regelmäßig und ist körperlich sehr fit. Was zeigt das?", ["Kalendarisches und funktionales Alter können weit auseinanderliegen", "Ihr Geburtsdatum muss falsch sein", "Mit 80 Jahren ist niemand mehr alt"], "Wie fit jemand ist, hängt nicht allein von den Lebensjahren ab."]
  ],
  /* 7 */ [
    ["Was ist eine sensorische Behinderung?", ["Eine Einschränkung der Sinne, zum Beispiel beim Sehen oder Hören", "Eine Einschränkung der Beweglichkeit", "Eine Einschränkung des Denkens und Erinnerns"], "Sensorisch bezieht sich auf die Sinne. Beweglichkeit ist körperlich, Denken und Erinnern kognitiv."],
    ["Wie begegnest du einer Person mit einer kognitiven Behinderung am besten?", ["In einfacher, klarer Sprache und mit genügend Zeit", "Möglichst laut und schnell", "Du sprichst mit der Begleitperson statt mit ihr"], "Sprich immer die Person selbst an – in einfacher Sprache und ohne Zeitdruck."]
  ],
  /* 8 */ [
    ["Was ist ein typisches Anzeichen für einen Schlaganfall?", ["Plötzlich hängender Mundwinkel, Lähmung einer Körperseite oder verwaschene Sprache", "Langsam zunehmende Vergesslichkeit über Monate", "Juckreiz an den Händen"], "Diese Anzeichen treten plötzlich auf. Dann sofort den Notruf 112 wählen – jede Minute zählt."],
    ["Was ist COPD?", ["Eine dauerhafte Verengung der Atemwege, meist nach jahrelangem Rauchen", "Eine Herzerkrankung", "Eine Form der Demenz"], "COPD ist eine chronisch obstruktive Lungenerkrankung. Die Atemwege sind dauerhaft verengt."]
  ],
  /* 9 */ [
    ["Welches Anzeichen spricht für eine Depression?", ["Anhaltende Niedergeschlagenheit, Antriebslosigkeit und Interessenverlust über mehrere Wochen", "Ein schlechter Tag nach einer unangenehmen Nachricht", "Gelegentliche Müdigkeit am Nachmittag"], "Entscheidend ist die Dauer. Eine Depression hält über Wochen an und betrifft den ganzen Alltag."],
    ["Eine betreute Person wirkt seit Wochen niedergeschlagen. Wie verhältst du dich?", ["Zuhören, sie ernst nehmen und deine Beobachtung an die Leitung weitergeben", "Sie auffordern, sich zusammenzureißen", "Das Thema wechseln und nichts sagen"], "Du musst nichts lösen. Zuhören und die Beobachtung weitergeben ist genau richtig."]
  ],
  /* 10 */ [
    ["Welche Demenzform ist die häufigste?", ["Die Alzheimer-Demenz", "Die Lewy-Body-Demenz", "Die frontotemporale Demenz"], "Rund zwei Drittel aller Demenzerkrankungen sind Alzheimer-Demenzen."],
    ["Eine Frau mit Demenz sucht ihre längst verstorbene Mutter. Was tust du?", ["Du gehst auf ihr Gefühl ein und lenkst behutsam auf etwas Angenehmes", "Du erklärst ihr, dass die Mutter seit Jahren tot ist", "Du überhörst die Frage"], "Die Wahrheit würde den Verlust immer wieder neu auslösen. Das Gefühl dahinter ist echt – darauf gehst du ein."]
  ],
  /* 11 */ [
    ["Welches Anzeichen ist typisch für Parkinson?", ["Zittern in Ruhe, steife Muskeln und verlangsamte Bewegungen", "Plötzlicher hoher Fieberanstieg", "Starker Juckreiz am ganzen Körper"], "Ruhezittern, Steifheit und verlangsamte Bewegungen sind die Leitsymptome."],
    ["Wie unterstützt du eine Person mit Parkinson beim Gehen?", ["Du gibst ihr Zeit, sorgst für freie Wege und drängst nicht zur Eile", "Du ziehst sie am Arm, damit es schneller geht", "Du lässt sie allein, damit sie übt"], "Zeitdruck verschlimmert die Bewegungsblockaden. Freie Wege beugen Stürzen vor."]
  ],
  /* 12 */ [
    ["Was unterscheidet Diabetes Typ 1 von Typ 2?", ["Bei Typ 1 stellt der Körper kein Insulin mehr her, bei Typ 2 wirkt das Insulin schlechter", "Typ 1 betrifft nur Kinder, Typ 2 nur Männer", "Typ 1 ist heilbar, Typ 2 nicht"], "Typ 1 ist ein Insulinmangel, Typ 2 beginnt mit einer Insulinresistenz."],
    ["Eine Person mit Diabetes wird plötzlich zittrig, schwitzt und wirkt verwirrt. Was liegt nahe?", ["Eine Unterzuckerung – sie braucht schnell etwas Zuckerhaltiges", "Sie hat zu viel getrunken", "Das ist nach dem Essen normal"], "Zittern, Schwitzen und Verwirrtheit sind typische Zeichen einer Unterzuckerung. Im Zweifel den Notruf wählen."]
  ],
  /* 13 */ [
    ["Was regelt § 53c SGB XI?", ["Qualifikation und Anforderungen an zusätzliche Betreuungskräfte", "Die Höhe des Pflegegeldes", "Die Zulassung von Pflegeheimen"], "§ 53c SGB XI legt fest, welche Voraussetzungen zusätzliche Betreuungskräfte mitbringen müssen."],
    ["Was gehört zu den Hauptaufgaben zusätzlicher Betreuungskräfte?", ["Betreuen, aktivieren und Gesellschaft leisten", "Medikamente verabreichen", "Pflegegrade festlegen"], "Betreuung und Aktivierung stehen im Mittelpunkt – medizinische Aufgaben gehören nicht dazu."]
  ],
  /* 14 */ [
    ["Worin unterscheidet sich der Leichtgewichtrollator vom Standardrollator?", ["Er ist leichter und lässt sich einfacher transportieren", "Er hat keine Bremsen", "Er ist nur für draußen zugelassen"], "Leichtgewichtrollatoren sind handlicher, besonders beim Tragen und im Auto."],
    ["Worauf achtest du beim Rollator vor jedem Einsatz?", ["Dass die Bremsen funktionieren und die Höhe passt", "Dass die Tasche gefüllt ist", "Dass er frisch poliert ist"], "Funktionierende Bremsen und die richtige Griffhöhe sind die wichtigsten Sicherheitspunkte."]
  ],
  /* 15 */ [
    ["Welche Nummer wählst du im Notfall?", ["112", "110", "116117"], "112 ist der europaweite Notruf für Rettungsdienst und Feuerwehr."],
    ["Eine Person ist bewusstlos, atmet aber normal. Was tust du?", ["Stabile Seitenlage und Notruf 112", "Sofort mit der Herzdruckmassage beginnen", "Sie aufsetzen und ihr Wasser geben"], "Bei vorhandener Atmung schützt die stabile Seitenlage die Atemwege. Herzdruckmassage nur ohne normale Atmung."]
  ],
  /* 16 */ [
    ["Wie sprichst du mit einer Person, die schlecht hört?", ["Zugewandt, deutlich und in normaler Lautstärke", "So laut wie irgend möglich", "Von hinten, damit sie nicht erschrickt"], "Blickkontakt und deutliche Aussprache helfen mehr als Lautstärke. Schreien verzerrt die Laute."],
    ["Welche Rolle spielt Körpersprache bei Menschen mit Demenz?", ["Eine große – Tonfall, Mimik und Berührung werden oft besser verstanden als Worte", "Gar keine", "Sie verwirrt die Person zusätzlich"], "Wenn Worte schwerer zugänglich werden, bleibt die Wirkung von Tonfall, Mimik und Berührung erhalten."]
  ],
  /* 17 */ [
    ["Welche vier Seiten hat eine Nachricht nach Schulz von Thun?", ["Sachinhalt, Selbstkundgabe, Beziehung und Appell", "Anrede, Inhalt, Gruß und Unterschrift", "Sehen, Hören, Fühlen und Denken"], "Jede Äußerung enthält alle vier Seiten gleichzeitig – gesendet wie empfangen."],
    ["Jemand sagt: „Es ist kalt hier.“ Du schließt daraufhin das Fenster. Auf welcher Seite hast du gehört?", ["Auf der Appellseite", "Auf der Sachseite", "Auf der Beziehungsseite"], "Du hast die Aussage als Aufforderung verstanden – das ist das Appell-Ohr."]
  ],
  /* 18 */ [
    ["Was ist ein sozialer Konflikt?", ["Eine Spannung zwischen mindestens zwei Personen mit unvereinbaren Zielen", "Ein Widerstreit in einem selbst", "Jede Meinungsverschiedenheit ohne weitere Folgen"], "Beim sozialen Konflikt sind mehrere Personen beteiligt. Ein Widerstreit in einem selbst ist ein innerer Konflikt."],
    ["Woran erkennst du einen schwelenden Konflikt früh?", ["An Rückzug, knappen Antworten und gereiztem Tonfall", "Nur daran, dass jemand laut wird", "Gar nicht, Konflikte kommen immer plötzlich"], "Lange bevor es laut wird, zeigen sich leise Zeichen. Wer sie bemerkt, kann früh gegensteuern."]
  ],
  /* 19 */ [
    ["Was ist der erste Schritt, wenn ein Konflikt gelöst werden soll?", ["Den Konflikt benennen und verstehen, worum es wirklich geht", "Sofort eine Lösung vorschlagen", "Abwarten, bis er von selbst verschwindet"], "Ohne eine klare Diagnose zielt jede Lösung ins Leere."],
    ["Warum sollten Konflikte nicht einfach ausgesessen werden?", ["Sie verschärfen sich meist und belasten die Zusammenarbeit", "Weil die Hausordnung es verbietet", "Weil sie sich immer von selbst lösen"], "Ungelöste Konflikte wachsen und wirken sich irgendwann auf die betreuten Menschen aus."]
  ],
  /* 20 */ [
    ["Was hilft in einer angespannten Situation am ehesten?", ["Ruhig bleiben, zuhören und das Gefühl der anderen Person ansprechen", "Lauter werden als die andere Person", "Die eigene Position sofort durchsetzen"], "Wer ruhig bleibt und das Gefühl benennt, nimmt der Situation die Schärfe."],
    ["Was bedeutet Deeskalation?", ["Eine Situation gezielt entspannen, bevor sie eskaliert", "Den Raum sofort verlassen", "Die andere Person festhalten"], "Deeskalation setzt früh an – durch Haltung, Sprache und Abstand."]
  ],
  /* 21 */ [
    ["Welche Belastung trifft pflegende Angehörige besonders häufig?", ["Eine Mischung aus körperlicher, seelischer, sozialer und finanzieller Belastung", "Ausschließlich finanzielle Sorgen", "Meist gar keine, weil Pflege zu Hause leicht ist"], "Die Belastungen summieren sich über alle Lebensbereiche – das macht die Situation so schwer."],
    ["Was entlastet pflegende Angehörige konkret?", ["Verhinderungspflege, Kurzzeitpflege und Angebote zur Unterstützung im Alltag", "Eine Erhöhung der Rente", "Ein Umzug in eine andere Stadt"], "Diese Leistungen schaffen Freiräume, damit Angehörige auch einmal Abstand bekommen."]
  ],
  /* 22 */ [
    ["Was ist Validation?", ["Die Gefühle und die Wirklichkeit der betreuten Person anerkennen, statt sie zu korrigieren", "Jede Aussage auf ihre Richtigkeit prüfen", "Die Person zum Realitätstraining anleiten"], "Validation nimmt das Erleben ernst. Korrigieren führt meist nur zu Unruhe und Rückzug."],
    ["Wofür steht die 10-Minuten-Aktivierung?", ["Kurze, regelmäßige Aktivierungseinheiten statt langer Programme", "Zehn Minuten Pause für die Betreuungskraft", "Ein Test, der zehn Minuten dauert"], "Kurze Einheiten passen besser zur Aufmerksamkeitsspanne und lassen sich leicht in den Tag einbauen."]
  ],
  /* 23 */ [
    ["Was bedeutet personenorientierte Betreuung?", ["Die Bedürfnisse und die Lebensgeschichte der betreuten Person stehen im Mittelpunkt", "Der Dienstplan bestimmt den Ablauf", "Alle Betreuten bekommen dasselbe Programm"], "Nicht die Aufgabe steht im Mittelpunkt, sondern der Mensch mit seiner Geschichte."],
    ["Der Wunsch der betreuten Person widerspricht deinem Auftrag. Was tust du?", ["Du suchst das Gespräch und klärst die Situation mit der Leitung", "Du entscheidest allein, was richtig ist", "Du überhörst den Wunsch"], "Solche Spannungen gehören dazu. Wichtig ist, sie anzusprechen statt sie allein auszutragen."]
  ],
  /* 24 */ [
    ["Was ist der Unterschied zwischen Versicherung und Kasse?", ["Die Versicherung ist das übergeordnete Prinzip, die Kasse ist der Träger", "Es ist dasselbe", "Die Kasse ist staatlich, die Versicherung privat"], "Die Krankenversicherung ist das Prinzip, die AOK oder eine BKK sind Kassen als Träger."],
    ["Wie wird ein Pflegegrad festgestellt?", ["Durch eine Begutachtung anhand von sechs Modulen", "Nach dem Alter der Person", "Nach der Höhe des Einkommens"], "Begutachtet wird, wie selbstständig jemand in sechs Lebensbereichen noch ist."]
  ],
  /* 25 */ [
    ["Wonach ordnet die Eisenhower-Matrix Aufgaben?", ["Nach Wichtigkeit und Dringlichkeit", "Nach Dauer und Kosten", "Nach der Reihenfolge des Eingangs"], "Aus den beiden Achsen ergeben sich vier Felder: sofort tun, planen, abgeben, weglassen."],
    ["Warum ist Selbstpflege Teil deiner Arbeit?", ["Nur wer auf sich achtet, kann andere dauerhaft gut begleiten", "Weil der Arbeitgeber es vorschreibt", "Gar nicht, das ist reine Privatsache"], "Erschöpfte Betreuungskräfte können nicht gut betreuen. Selbstpflege ist berufliche Grundlage."]
  ],
  /* 26 */ [
    ["Welche drei Säulen gehören zum 3-Säulen-Modell?", ["Bewegung, Alltag sowie Licht und Farbe", "Ernährung, Schlaf und Medikamente", "Lesen, Rechnen und Schreiben"], "Die drei Säulen geben dem Tag Struktur, Bewegung und Orientierung."],
    ["Wie setzt du die Säule Licht und Farbe um?", ["Tageslicht nutzen und Räume freundlich und kontrastreich gestalten", "Die Vorhänge geschlossen halten", "Nur farbloses Licht verwenden"], "Tageslicht stützt den Tag-Nacht-Rhythmus, Kontraste helfen bei der Orientierung."]
  ],
  /* 27 */ [
    ["Was beschreibt das Stressmodell von Lazarus?", ["Dass erst die eigene Bewertung einer Situation entscheidet, ob Stress entsteht", "Dass Stress bei allen Menschen gleich wirkt", "Dass Stress nur körperliche Ursachen hat"], "Dieselbe Situation kann für die eine Person Stress sein und für die andere nicht."],
    ["Was ist eine Coping-Strategie?", ["Eine Art, mit Belastung umzugehen", "Ein Medikament gegen Stress", "Eine Atemtechnik beim Sport"], "Coping heißt Bewältigung – zum Beispiel das Problem angehen oder die eigene Bewertung verändern."]
  ],
  /* 28 */ [
    ["Was steht am Anfang eines Burnouts häufig?", ["Übermäßiger Einsatz und das Gefühl, unverzichtbar zu sein", "Gleichgültigkeit von Anfang an", "Eine körperliche Erkrankung"], "Burnout beginnt meist nicht mit Erschöpfung, sondern mit besonders hohem Einsatz."],
    ["Was beschreibt das Helfersyndrom?", ["Das eigene Wohl wird dauerhaft hinter das Helfen gestellt", "Die Freude an der Arbeit mit Menschen", "Die Weigerung, anderen zu helfen"], "Helfen wird zur einzigen Quelle von Anerkennung – die eigenen Grenzen geraten aus dem Blick."]
  ],
  /* 29 */ [
    ["Was gehört in die Dokumentation?", ["Sachliche Beobachtungen und die erbrachten Leistungen", "Persönliche Vermutungen über die Familie", "Nur Auffälligkeiten, sonst nichts"], "Dokumentiert wird, was beobachtet und getan wurde – sachlich und ohne Bewertung."],
    ["Warum ist Dokumentation wichtig?", ["Sie macht die Arbeit nachvollziehbar und sichert alle Beteiligten ab", "Sie ist eine reine Formsache", "Sie dient der Bewertung der Kolleginnen"], "Was nicht dokumentiert ist, gilt im Zweifel als nicht geleistet."]
  ],
  /* 30 */ [
    ["Wozu dient Biographiearbeit?", ["Die Lebensgeschichte kennenlernen, um Vorlieben und Gewohnheiten zu verstehen", "Lücken im Lebenslauf prüfen", "Die Pflegebedürftigkeit nachweisen"], "Wer die Geschichte eines Menschen kennt, versteht sein Verhalten und findet leichter einen Zugang."],
    ["Wie beginnst du ein Biographiegespräch am besten?", ["Mit offenen Fragen und genügend Zeit", "Mit einem Fragebogen, den du zügig abarbeitest", "Mit Fragen nach Krankheiten"], "Offene Fragen laden zum Erzählen ein. Ein abgehakter Fragebogen tut das nicht."]
  ],
  /* 31 */ [
    ["Wie lange muss ein Händedesinfektionsmittel mindestens einwirken?", ["30 Sekunden", "5 Sekunden", "3 Minuten"], "Erst nach etwa 30 Sekunden ist die Wirkung erreicht. Die Hände müssen so lange feucht bleiben."],
    ["Was ist der häufigste Übertragungsweg für Krankheitserreger?", ["Die Hände", "Der Blickkontakt", "Die Raumtemperatur"], "Die meisten Erreger werden über die Hände weitergegeben. Deshalb ist Händehygiene so wirksam."]
  ],
  /* 32 */ [
    ["Welche Faktoren bestimmen gemeinsam das Reinigungsergebnis?", ["Chemie, Mechanik, Temperatur und Zeit", "Allein das Reinigungsmittel", "Allein die Temperatur"], "Diese vier Faktoren wirken zusammen. Fehlt einer, müssen die anderen das ausgleichen."],
    ["Wie arbeitest du rückenschonend?", ["Aufrecht, mit passender Gerätelänge und ohne den Rumpf zu verdrehen", "Möglichst tief gebeugt", "Schnell und mit viel Kraft"], "Die richtige Gerätelänge erspart dem Rücken das Bücken – über Jahre macht das den Unterschied."]
  ],
  /* 33 */ [
    ["Warum darfst du Reinigungsmittel nicht mischen?", ["Es können gefährliche Gase entstehen", "Die Wirkung verdoppelt sich", "Es gibt nur Flecken"], "Besonders Chlorreiniger und saure Reiniger setzen zusammen giftiges Gas frei."],
    ["Wofür steht die Dosierangabe auf der Flasche?", ["Für die Menge, die für ein gutes Ergebnis nötig ist – mehr reinigt nicht besser", "Für eine Mindestmenge, die man gern überschreiten darf", "Für den Preis pro Liter"], "Überdosierung hinterlässt Rückstände, belastet die Umwelt und kostet unnötig Geld."]
  ],
  /* 34 */ [
    ["In welcher Reihenfolge reinigst du einen Raum?", ["Von oben nach unten", "Von unten nach oben", "Immer zuerst den Boden"], "Staub und Schmutz fallen nach unten. Der Boden kommt deshalb zum Schluss."],
    ["Was gehört zur Grundreinigung und nicht zur Unterhaltsreinigung?", ["Fenster, Türen und Heizkörper", "Staubsaugen", "Das Bad feucht wischen"], "Die Unterhaltsreinigung hält den Alltag sauber, die Grundreinigung erfasst seltener gereinigte Bereiche."]
  ],
  /* 35 */ [
    ["Welches Material verträgt keine sauren Reiniger?", ["Naturstein wie Marmor", "Keramikfliesen", "Edelstahl"], "Säure greift Naturstein an und macht die Oberfläche dauerhaft stumpf."],
    ["Womit beginnst du die Reinigung im Bad?", ["Mit den saubersten Bereichen – das WC kommt zuletzt", "Mit dem WC", "Mit dem Boden"], "So verschleppst du keine Keime vom WC in den übrigen Raum."]
  ],
  /* 36 */ [
    ["Wie pflegst du Rauleder, also Velours?", ["Trocken bürsten, ohne Wasser und ohne Pflegemilch", "Mit viel Wasser abwaschen", "Mit Scheuermilch behandeln"], "Wasser und Fettpflege verkleben die Fasern. Rauleder wird trocken aufgebürstet."],
    ["Was tust du, bevor du ein Mittel auf einem unbekannten Material einsetzt?", ["An einer unauffälligen Stelle testen", "Großflächig auftragen", "Das Mittel unverdünnt verwenden"], "Ein kurzer Test an verdeckter Stelle verhindert dauerhafte Schäden."]
  ],
  /* 37 */ [
    ["Was gehört zum hygienischen Waschen?", ["Eine ausreichend hohe Temperatur zusammen mit einem Vollwaschmittel", "Möglichst viel Weichspüler", "Kaltwäsche mit langem Programm"], "Erst Temperatur und Vollwaschmittel zusammen wirken keimreduzierend."],
    ["Wonach richtest du die Waschtemperatur?", ["Nach dem Pflegeetikett im Textil", "Allein nach dem Verschmutzungsgrad", "Immer nach 60 Grad"], "Das Etikett nennt die Höchsttemperatur. Darüber droht ein dauerhafter Schaden."]
  ],
  /* 38 */ [
    ["Warum lohnen sich kleine Ausbesserungen?", ["Kleidung bleibt länger nutzbar und vertraute Stücke gehen nicht verloren", "Weil Nähen vorgeschrieben ist", "Weil neue Kleidung nicht gekauft werden darf"], "Gerade für ältere Menschen hängen an einzelnen Kleidungsstücken oft Erinnerungen."],
    ["Was brauchst du zum Annähen eines Knopfes?", ["Nadel, passendes Garn und eine Schere", "Nur Klebstoff", "Zwingend eine Nähmaschine"], "Ein kleines Nähset genügt. Knöpfe werden von Hand angenäht."]
  ],
  /* 39 */ [
    ["Wie lagerst du rohes Fleisch im Kühlschrank?", ["Unten und getrennt von anderen Lebensmitteln", "Oben neben dem Obst", "In der Kühlschranktür"], "Unten ist es am kältesten. Getrennte Lagerung verhindert, dass Keime auf andere Lebensmittel übergehen."],
    ["Woran erkennst du Vorratsschädlinge?", ["An Gespinsten, Löchern in Packungen und kleinen Käfern im Vorrat", "An beschlagenen Fenstern", "An einem vollen Kühlschrank"], "Gespinste in Mehl oder Müsli sind ein deutliches Zeichen. Befallene Vorräte gehören entsorgt."]
  ],
  /* 40 */ [
    ["Wovon nehmen ältere Menschen besonders oft zu wenig auf?", ["Flüssigkeit", "Zucker", "Salz"], "Das Durstgefühl lässt im Alter nach. Regelmäßiges Anbieten von Getränken ist deshalb wichtig."],
    ["Wie unterstützt du eine Person mit Demenz beim Essen?", ["Mit Ruhe, einem klaren Gedeck und gut erkennbaren Speisen", "Mit möglichst vielen Reizen am Tisch", "Indem du zum schnellen Essen anhältst"], "Weniger Ablenkung und guter Kontrast auf dem Teller helfen, das Essen zu erkennen und zu schaffen."]
  ]
  ];
  MODS.forEach(function (m, i) {
    m.q = (QUIZ[i] || []).map(function (q, qi) {
      return { id: m.id + 'q' + (qi + 1), text: q[0], opts: q[1], why: q[2] };
    });
  });

  /* ---------- Piktogramme (zweifarbig, gerundet) ---------- */
  const PICS = {
    house: '<path class="f" d="M7 23 24 8l17 15v15a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z"/><path class="w" d="M19 41V29h10v12z"/>',
    doc: '<path class="f" d="M12 5h18l8 8v30H12z"/><path class="w" d="M30 5v8h8z"/><path class="s" d="M18 23h14M18 30h14M18 37h8"/>',
    heart: '<path class="f" d="M24 41C24 41 7 31 7 19.5a8.5 8.5 0 0 1 17-3 8.5 8.5 0 0 1 17 3C41 31 24 41 24 41z"/><path class="s" d="M12 25h7l3-6 4 11 3-5h7"/>',
    bulb: '<path class="f" d="M24 5a13 13 0 0 0-7.5 23.6c1.5 1.2 2.5 2.7 2.5 5.4h10c0-2.7 1-4.2 2.5-5.4A13 13 0 0 0 24 5z"/><path class="s" d="M19 39h10M21 43h6M20 21l4 4 4-4"/>',
    chat: '<path class="f" d="M7 9h34a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H21l-9 8v-8H7a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z"/><path class="s d" d="M15 22.5h.01M24 22.5h.01M33 22.5h.01"/>',
    bucket: '<path class="f" d="M9 18h30l-3 21a4 4 0 0 1-4 3.5H16a4 4 0 0 1-4-3.5z"/><path class="s" d="M14 18a10 10 0 0 1 20 0"/><path class="s d" d="M19 30h.01M28 34h.01"/>',
    shield: '<path class="f" d="M24 5l15 5.5V22c0 10-6 17-15 21C15 39 9 32 9 22V10.5z"/><path class="s" d="M17 23.5l5 5 9-10"/>',
    sun: '<circle class="f" cx="24" cy="24" r="9"/><path class="s" d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M36.7 11.3l-3.5 3.5M14.8 33.2l-3.5 3.5"/>',
    cross: '<path class="f" d="M18 6h12v12h12v12H30v12H18V30H6V18h12z"/>',
    check: '<circle class="f" cx="24" cy="24" r="18"/><path class="s" d="M15 24.5l6.5 6.5L33 18"/>'
  };
  function glyph(name, size, mono) {
    size = size || 36;
    const style = mono ? ' style="--ic-fill:rgba(255,255,255,.3);--ic-line:#fff;--surface:#0E8446"' : '';
    return '<svg class="ic" width="' + size + '" height="' + size + '" viewBox="0 0 48 48"' + style + ' aria-hidden="true">' + PICS[name] + '</svg>';
  }
  const TICK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  /* ---------- Zustand ---------- */
  const state = {
    booted: false, db: null, user: null, dl: null, me: null, uid: null,
    isAdmin: false, canWrite: true, done: {}, ans: {}, ws: {}, ready: false, dbError: false, pending: 0, definitive: false, slow: false,
    error: '', team: [], teamReady: false, names: {}, emails: {}
  };
  const app = document.getElementById('app');
  let writeChain = Promise.resolve();

  /* ---------- Hilfsfunktionen ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtMin(m) {
    const h = Math.floor(m / 60), r = m % 60;
    if (h && r) return h + ' Std. ' + r + ' Min.';
    return h ? h + ' Std.' : r + ' Min.';
  }
  function fmtHours(n) { return (n * MIN / 60).toLocaleString('de-DE', { maximumFractionDigits: 2 }); }
  function fmtDate(ts) {
    return ts ? new Date(ts).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–';
  }
  function isDone(id) { return !!state.done[id]; }
  function countDone(done) { return MODS.filter(function (m) { return done[m.id]; }).length; }
  function canSave() { return !!(state.db && state.uid && state.canWrite && state.ready && !state.dbError); }
  function firstName() {
    const n = state.me && state.me.name ? state.me.name.trim() : '';
    return n ? n.split(/\s+/)[0] : '';
  }
  function useCap(name) {
    if (!window.claude || typeof window.claude.use !== 'function') return Promise.resolve(null);
    return window.claude.use(name).catch(function () { return null; });
  }

  /* ---------- Ansichten ---------- */
  function currentView() {
    const h = (location.hash || '').replace(/^#/, '');
    if (h === 'fortschritt') return { name: 'fortschritt' };
    if (h === 'team' && state.isAdmin) return { name: 'team' };
    const m = /^modul-(\d+)$/.exec(h);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= TOTAL) return { name: 'modul', n: n };
    }
    return { name: 'start' };
  }

  function headerHtml(v) {
    const cur = function (name) { return v.name === name || (name === 'start' && v.name === 'modul') ? ' aria-current="page"' : ''; };
    let who = '';
    if (state.me && state.uid) {
      who = '<button type="button" class="who-btn" data-act="account" aria-label="Mein Konto"><img src="' + esc(state.me.avatarUrl) + '" alt=""><span>' + esc(state.me.name || 'Konto') + '</span></button>';
    } else if (state.booted) {
      who = '<div class="who"><span>Nicht angemeldet</span></div>';
    }
    return '<header class="top"><div class="wrap"><div class="inner bar">' +
      '<a class="brand" href="#start"><img class="logo" src="data:image/png;base64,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" alt=""><span><b>Haushaltspartner</b><small>Schulung Alltagsunterstützung</small></span></a>' +
      '<nav class="nav" aria-label="Hauptnavigation">' +
      '<a href="#start"' + cur('start') + '>Module</a>' +
      '<a href="#fortschritt"' + cur('fortschritt') + '>Mein Fortschritt</a>' +
      (state.isAdmin ? '<a href="#team"' + cur('team') + '>Team</a>' : '') +
      '</nav>' + who + '</div></div></header>';
  }

  function banners() {
    let h = '';
    if (state.booted && !state.db) {
      h += '<div class="note" role="status"><div><b>Du bist nicht angemeldet</b>Öffne die Schulung über den Einladungslink von Haushaltspartner und melde dich an. Ohne Anmeldung kannst du die Module ansehen, dein Fortschritt wird aber nicht gespeichert.</div></div>';
    } else if (state.booted && !state.uid) {
      h += '<div class="note" role="status"><div><b>Anmeldung nicht erkannt</b>Für diese Ansicht liegt keine Kennung vor. Dein Fortschritt kann nicht gespeichert werden. Öffne die Seite über deinen Einladungslink.</div></div>';
    } else if (state.booted && !state.canWrite) {
      h += '<div class="note" role="status"><div><b>Nur Leserechte</b>Du kannst die Module lesen, aber nichts speichern. Bitte die Geschäftsleitung, dich mit Schreibrechten (Mitwirkende) einzuladen.</div></div>';
    }
    if (state.slow) {
      h += '<div class="note" role="status"><div><b>Verbindung langsam</b>Dein gespeicherter Stand wird gerade geladen. Die Anzeige kann veraltet sein.</div></div>';
    }
    if (state.error) {
      h += '<div class="note err" role="alert"><div><b>Das hat nicht geklappt</b>' + esc(state.error) + '</div></div>';
    }
    return h;
  }

  function ring(pct, size) {
    const r = 46, C = 2 * Math.PI * r, off = C * (1 - pct / 100);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 120 120" role="img" aria-label="' + pct + ' Prozent abgeschlossen">' +
      '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--surface-2)" stroke-width="11"/>' +
      '<circle class="ringp" cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 60 60)"/>' +
      '<text x="60" y="68" text-anchor="middle" font-size="26" font-weight="800" style="fill:var(--fg);font-family:var(--font-display)">' + pct + '%</text></svg>';
  }

  function modRow(m) {
    const d = isDone(m.id);
    return '<a class="mod' + (d ? ' is-done' : '') + '" href="#modul-' + m.n + '">' +
      '<span class="st" aria-hidden="true">' + (d ? TICK : '') + '</span>' +
      '<span class="mt"><span class="mtitle">' + esc(m.title) + '</span><span class="mmeta">Modul ' + m.n + ' · ' + MIN + ' Min.' + (d ? ' · abgeschlossen' : '') + '</span></span>' +
      '<span class="go" aria-hidden="true">›</span></a>';
  }

  function dayCard(d, di) {
    const mods = MODS.filter(function (m) { return m.day === di; });
    const n = mods.filter(function (m) { return isDone(m.id); }).length;
    return '<section class="card day"><header class="dayhead"><span class="tile t' + (di % 2) + '">' + glyph(d.g) + '</span>' +
      '<div><p class="eyebrow">Tag ' + (di + 1) + '</p><h2>' + esc(d.t) + '</h2></div><span class="cnt">' + n + ' von ' + mods.length + '</span></header>' +
      '<div class="mods">' + mods.map(modRow).join('') + '</div></section>';
  }

  function startView() {
    const n = countDone(state.done), pct = Math.round(n / TOTAL * 100);
    const next = MODS.find(function (m) { return !isDone(m.id); });
    const name = firstName();
    const cta = next
      ? '<a class="btn pur" href="#modul-' + next.n + '">' + (n ? 'Weiter mit Modul ' : 'Mit Modul ') + next.n + (n ? '' : ' starten') + '</a>'
      : '<a class="btn ghost" href="#fortschritt">Alle Module abgeschlossen</a>';
    return '<div class="stack">' + banners() +
      '<div class="band"><div class="hero"><div class="intro"><p class="eyebrow">Schulung Alltagsunterstützung</p>' +
      '<h1>' + (name ? 'Hallo ' + esc(name) : 'Willkommen') + '</h1>' +
      '<p class="lead">Zehn Tage mit je vier Modulen. Du bestimmst dein Tempo, dein Stand wird automatisch gespeichert.</p>' +
      '<ul class="facts"><li><b>10</b>Tage</li><li><b>' + TOTAL + '</b>Module</li><li><b>' + fmtHours(TOTAL) + '</b>Stunden Lernzeit</li></ul></div>' +
      '<div class="card ringcard">' + ring(pct, 120) +
      '<div><h2>Dein Stand</h2><p>' + n + ' von ' + TOTAL + ' Modulen<br>' + fmtHours(n) + ' von ' + fmtHours(TOTAL) + ' Stunden</p></div>' +
      '<div class="cta">' + cta + '</div></div></div></div>' +
      '<div class="days">' + DAYS.map(dayCard).join('') + '</div></div>';
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function order(q) {
    return q.opts.map(function (_, i) { return i; }).sort(function (a, b) {
      return hashStr(q.id + ':' + a) - hashStr(q.id + ':' + b);
    });
  }
  function answerLocked() {
    return !state.booted || !!(state.db && state.uid && state.canWrite && !state.ready && !state.dbError);
  }

  function quizHtml(m) {
    const locked = answerLocked();
    const total = m.q.length;
    if (!total) {
      const dn = isDone(m.id);
      return '<section class="card panel quiz">' +
        '<div class="qstat">' + (dn ? '<p><b>Modul abgeschlossen</b> am ' + fmtDate(state.done[m.id]) + '.</p>' : '') +
        '<div class="actions"><button type="button" class="btn' + (dn ? ' ghost' : '') + '" data-act="' + (dn ? 'reset' : 'complete') + '" data-id="' + m.id + '"' + (locked ? ' disabled' : '') + '>' + (dn ? 'Modul zurücksetzen' : 'Modul abschließen') + '</button></div></div></section>';
    }
    const okN = m.q.filter(function (q) { return state.ans[q.id] && state.ans[q.id].ok; }).length;
    const items = m.q.map(function (q, qi) {
      const st = state.ans[q.id];
      const solved = !!(st && st.ok);
      const opts = order(q).map(function (oi, pos) {
        const picked = !!st && st.a === oi;
        let cls = 'opt', mark = String.fromCharCode(65 + pos), sr = '';
        if (picked && st.ok) { cls += ' ok'; mark = TICK; sr = ' (richtig)'; }
        else if (picked) { cls += ' bad'; mark = '✕'; sr = ' (falsch)'; }
        return '<button type="button" class="' + cls + '" data-act="answer" data-q="' + q.id + '" data-o="' + oi + '"' + (solved || locked ? ' disabled' : '') + '>' +
          '<span class="mk" aria-hidden="true">' + mark + '</span><span>' + esc(q.opts[oi]) + '<span class="sr">' + sr + '</span></span></button>';
      }).join('');
      let fb = '';
      if (solved) fb = '<div class="fb ok" role="status"><b>Richtig.</b> ' + esc(q.why) + '</div>';
      else if (st) fb = '<div class="fb bad" role="status"><b>Nicht ganz.</b> Lies die Frage noch einmal und tippe eine andere Antwort an.</div>';
      return '<div class="q"><p class="eyebrow">Frage ' + (qi + 1) + ' von ' + total + '</p><h3>' + esc(q.text) + '</h3><div class="opts">' + opts + '</div>' + fb + '</div>';
    }).join('');
    const saving = state.booted && !(state.db && state.uid && state.canWrite)
      ? ' In dieser Ansicht wird dein Stand nicht gespeichert.' : ' Dein Stand wird automatisch gespeichert.';
    const hint = locked && state.booted ? '<p class="qhint">Dein gespeicherter Stand wird geladen. Gleich kannst du loslegen.</p>' : '';
    const done = isDone(m.id);
    const stat = done
      ? '<div class="qstat"><p><b>Modul abgeschlossen</b> am ' + fmtDate(state.done[m.id]) + (okN === total ? '. Alle Aufgaben sind richtig beantwortet.' : '.') + '</p>' +
        '<div class="actions"><button type="button" class="btn ghost" data-act="reset" data-id="' + m.id + '"' + (locked ? ' disabled' : '') + '>Modul zurücksetzen</button></div></div>'
      : '<div class="qstat"><p><b>' + okN + ' von ' + total + ' Aufgaben richtig.</b> Das Modul wird automatisch abgeschlossen, sobald alle richtig sind.</p>' +
        '<div class="meter" role="img" aria-label="' + okN + ' von ' + total + ' Aufgaben richtig"><span style="width:' + (okN / total * 100) + '%"></span></div></div>';
    return '<section class="card panel quiz"><h2>Aufgaben</h2><p class="qintro">Tippe auf die richtige Antwort. Du siehst sofort, ob sie stimmt.' + saving + '</p>' + hint + items + stat + '</section>';
  }

  function wsLocal() { try { return JSON.parse(localStorage.getItem('hp_ws') || '{}') || {}; } catch (e) { return {}; } }
  function wsMark(id) {
    state.ws = state.ws || {};
    state.ws[id] = true;
    try { const l = wsLocal(); l[id] = true; localStorage.setItem('hp_ws', JSON.stringify(l)); } catch (e) { /* ohne Speicher */ }
  }
  function wsOpen(id) { return !!((state.ws && state.ws[id]) || wsLocal()[id]); }
  function wsSolved(w) {
    return wsOpen(w.id)
      ? '<button type="button" class="btn" data-wssolved="' + esc(w.id) + '" data-wsdl="solved" data-wsid="' + esc(w.id) + '">2 · Lösungsblatt speichern (PDF)</button>'
      : '<button type="button" class="btn ghost locked" data-wssolved="' + esc(w.id) + '" data-wsdl="solved" data-wsid="' + esc(w.id) + '" aria-disabled="true">2 · Lösungsblatt gesperrt: erst das leere Blatt speichern</button>';
  }
  function wsHtml(w) {
    return '<div class="ws" data-ws="' + esc(w.id) + '"><p class="ws-t">' + esc(w.title) + '</p>' +
      '<button type="button" class="btn ghost" data-wsdl="empty" data-wsid="' + esc(w.id) + '">1 · Leeres Arbeitsblatt speichern (PDF zum Ausfüllen)</button>' +
      wsSolved(w) + '<p class="ws-msg" role="status"></p></div>';
  }
  function wsFind(id) {
    let src = null;
    Object.keys(MATERIAL).forEach(function (k) { MATERIAL[k].forEach(function (t) { t.parts.forEach(function (p) { if (p.ws && p.ws.id === id) src = p.ws; }); }); });
    return src;
  }
  function materialHtml(topics) {
    return '<section class="card panel mat"><h2>Lernmaterial</h2>' + topics.map(function (t) {
      return '<div class="topic"><h3>' + esc(t.t) + '</h3>' + t.parts.map(function (p) {
        return '<div class="part">' + (p.s ? '<h4>' + esc(p.s) + '</h4>' : '') + (p.p ? '<p>' + esc(p.p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</p>' : '') +
          (p.ws ? wsHtml(p.ws) : '') +
          (p.video ? '<div class="vid"><video controls playsinline preload="metadata" data-poster="' + esc(p.poster) + '" data-src="' + esc(p.video) + '" aria-label="' + esc(p.alt) + '">Dein Browser kann dieses Video nicht abspielen.</video></div>' : '') +
          (p.ill ? '<div class="ill" role="img" aria-label="' + esc(ILLU[p.ill][1]) + '">' + ILLU[p.ill][0] + '</div>' : '') +
          (p.imgs ? '<div class="figs">' + p.imgs.map(function (g) { return '<img src="' + IMGS[g[0]] + '" alt="' + esc(g[1]) + '">'; }).join('') + '</div><p class="zoomhint">Bild antippen zum Vergrößern</p>' : '') +
          (p.ul ? '<ul>' + p.ul.map(function (li) { return '<li>' + esc(li).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('') + '</div>';
    }).join('') + '</section>';
  }

  function modulView(n) {
    const m = MODS[n - 1], d = isDone(m.id), day = DAYS[m.day];
    const prev = MODS[n - 2], next = MODS[n];
    const ts = state.done[m.id];
    return '<div class="mod"><p class="crumb"><a href="#start">‹ Alle Module</a></p><div class="stack">' + banners() +
      '<section class="card mhead"><p class="eyebrow">Tag ' + (m.day + 1) + ' · ' + esc(day.t) + '</p><h1>' + esc(m.title).replace(/\//g, '/&#8203;') + '</h1>' +
      '<div class="pills"><span class="pill">Modul ' + n + ' von ' + TOTAL + '</span><span class="pill">' + MIN + ' Minuten</span>' +
      (d ? '<span class="pill ok">Abgeschlossen am ' + fmtDate(ts) + '</span>' : '<span class="pill warn">Offen</span>') + '</div></section>' +
      '<div class="cols"><section class="card panel"><h2>Das lernst du</h2><ul class="goals">' +
      m.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></section>' +
      (MATERIAL[n] ? '' : '<section class="card panel"><h2>Lernmaterial</h2><div class="ph"><span class="tile t' + (m.day % 2) + '">' + glyph(day.g) + '</span>' +
      '<p>Video, Folien und Handout zu diesem Modul werden von Haushaltspartner ergänzt. Sobald das Material da ist, findest du es hier.</p></div></section>') + '</div>' +
      (MATERIAL[n] ? materialHtml(MATERIAL[n]) : '') +
      quizHtml(m) +
      '<div class="pager">' +
      (prev ? '<a href="#modul-' + prev.n + '">‹ Modul ' + prev.n + ': ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a href="#modul-' + next.n + '">Modul ' + next.n + ': ' + esc(next.title) + ' ›</a>' : '') + '</div></div></div>';
  }

  function fortschrittView() {
    const n = countDone(state.done), pct = Math.round(n / TOTAL * 100);
    const rows = DAYS.map(function (d, di) {
      const mods = MODS.filter(function (m) { return m.day === di; });
      const c = mods.filter(function (m) { return isDone(m.id); }).length;
      return '<div class="dayrow"><span><b>Tag ' + (di + 1) + '</b> · ' + esc(d.t) + '</span>' +
        '<div class="meter" role="img" aria-label="' + c + ' von ' + mods.length + '"><span style="width:' + (c / mods.length * 100) + '%"></span></div>' +
        '<span class="n">' + c + ' / ' + mods.length + '</span></div>';
    }).join('');
    const finished = MODS.filter(function (m) { return isDone(m.id); })
      .sort(function (a, b) { return state.done[b.id] - state.done[a.id]; });
    const list = finished.length
      ? finished.map(function (m) {
          return '<div class="li"><a href="#modul-' + m.n + '">Modul ' + m.n + ': ' + esc(m.title) + '</a><small>' + fmtDate(state.done[m.id]) + '</small></div>';
        }).join('')
      : '<p style="color:var(--muted)">Noch kein Modul abgeschlossen. Sobald du eines abschließt, erscheint es hier mit Datum.</p>';
    const done = n === TOTAL
      ? '<div class="note" role="status" style="background:var(--brand-soft);border-color:var(--brand)"><div><b style="color:var(--brand)">Alle Module abgeschlossen</b>Melde dich jetzt bei der Geschäftsleitung für deine Teilnahmebescheinigung.</div></div>' : '';
    return '<div class="stack"><div><p class="eyebrow">Mein Fortschritt</p><h1 style="font-size:clamp(26px,4vw,36px)">Dein Stand in der Schulung</h1></div>' +
      banners() + done +
      '<section class="card summary">' + ring(pct, 120) +
      '<div class="nums"><div><b>' + n + ' / ' + TOTAL + '</b><span>Module abgeschlossen</span></div>' +
      '<div><b>' + fmtHours(n) + ' Std.</b><span>von ' + fmtHours(TOTAL) + ' Std. Lernzeit</span></div>' +
      '<div><b>' + (TOTAL - n) + '</b><span>Module offen</span></div></div></section>' +
      '<div class="cols"><section class="card panel"><h2>Nach Tagen</h2><div>' + rows + '</div></section>' +
      '<section class="card panel"><h2>Abgeschlossen</h2><div class="list">' + list + '</div>' +
      '<p style="color:var(--muted);font-size:14px">Dein Stand ist für die Geschäftsleitung einsehbar. Sie dokumentiert damit die Schulung.</p></section></div></div>';
  }

  function teamView() {
    const rows = state.team.filter(function (r) { return r.id !== state.uid || !state.isAdmin; }).sort(function (a, b) { return (state.names[a.id] || 'zzz').localeCompare(state.names[b.id] || 'zzz', 'de'); });
    let avg = 0, fin = 0; rows.forEach(function (r) { const c = countDone(r.done); avg += c / TOTAL * 100; if (c === TOTAL) fin++; });
    avg = rows.length ? Math.round(avg / rows.length) : 0;
    let body;
    if (!state.teamReady) {
      body = '<p style="color:var(--muted)">Lade Teamübersicht …</p>';
    } else if (!rows.length) {
      body = '<p style="color:var(--muted)">Noch keine Einträge. Lege mit „Mitarbeiterin anlegen“ die erste Person an. Sie erscheint hier sofort mit 0 %.</p>';
    } else {
      body = '<div class="tablebox"><table><thead><tr><th>Name</th><th>E-Mail</th><th>Fortschritt</th><th>Module</th><th>Stunden</th><th>Zuletzt aktiv</th><th>Status</th><th>Aktionen</th></tr></thead><tbody>' +
        rows.map(function (r) {
          const c = countDone(r.done), pct = c / TOTAL * 100;
          const st = c === 0 ? ['', 'Nicht begonnen'] : c === TOTAL ? ['ok', 'Abgeschlossen'] : ['warn', 'In Bearbeitung'];
          const nm = state.names[r.id] || 'Unbekannt';
          return '<tr><td data-l="Name"><b>' + esc(nm) + '</b>' + (r.id === state.uid ? ' (du)' : '') + '</td>' +
            '<td data-l="E-Mail">' + (state.emails[r.id] ? esc(state.emails[r.id]) : '–') + '</td>' +
            '<td data-l="Fortschritt"><div style="display:flex;align-items:center;gap:10px"><b>' + Math.round(pct) + ' %</b><div class="meter" style="flex:1;min-width:60px"><span style="width:' + pct + '%"></span></div></div></td>' +
            '<td data-l="Module">' + c + ' / ' + TOTAL + '</td><td data-l="Stunden">' + fmtHours(c) + '</td>' +
            '<td data-l="Zuletzt aktiv">' + fmtDate(r.last) + '</td>' +
            '<td data-l="Status"><span class="pill ' + st[0] + '">' + st[1] + '</span></td>' +
            '<td data-l="Aktionen"><div class="rowact"><button type="button" class="btn ghost small" data-act="resetpw" data-uid="' + esc(r.id) + '" data-nm="' + esc(nm) + '">Passwort neu</button>' +
            '<button type="button" class="btn ghost small" data-act="deluser" data-uid="' + esc(r.id) + '" data-nm="' + esc(nm) + '">Entfernen</button></div></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    const exp = '<div class="actions"><button type="button" class="btn" data-act="newuser">Mitarbeiterin anlegen</button>' +
      (state.dl && rows.length ? '<button type="button" class="btn ghost" data-act="csv">Nachweis als CSV speichern</button>' : '') + '</div>';
    return '<div class="stack"><div><p class="eyebrow">Geschäftsleitung</p><h1 style="font-size:clamp(26px,4vw,36px)">Team-Übersicht</h1></div>' + banners() +
      '<section class="card panel"><div class="actions" style="justify-content:space-between"><h2>Stand aller Mitarbeiterinnen</h2>' + exp + '</div>' +
      (rows.length ? '<p style="margin:0 0 12px"><b>' + rows.length + '</b> Mitarbeiterinnen · Durchschnitt <b>' + avg + ' %</b> · abgeschlossen: <b>' + fin + '</b></p>' : '') + body + '</section>' +
      '<p style="color:var(--muted);font-size:14px">Die CSV enthält pro Person das Abschlussdatum jedes Moduls und eignet sich als Teilnahmenachweis.</p></div>';
  }

  function setHdr() {
    const h = app.querySelector('header.top');
    if (h) document.documentElement.style.setProperty('--hdr', (h.offsetHeight - 1) + 'px');
  }
  window.addEventListener('resize', setHdr);

  function render() {
    const y = window.scrollY;
    const ae = document.activeElement;
    const fq = ae && ae.getAttribute ? ae.getAttribute('data-q') : null;
    const fo = ae && ae.getAttribute ? ae.getAttribute('data-o') : null;
    const v = currentView();
    let body;
    if (v.name === 'modul') body = modulView(v.n);
    else if (v.name === 'fortschritt') body = fortschrittView();
    else if (v.name === 'team') body = teamView();
    else body = startView();
    app.innerHTML = headerHtml(v) +
      '<main class="wrap"><div class="inner">' + body + '</div></main>' +
      '<footer class="wrap"><div class="inner foot">Haushaltspartner · Wilhelm Busch Str. 6, 30167 Hannover · Tel. 0511 57092670' +
      '<span class="legal-links"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutzerklärung</a></span></div></footer>';
    setHdr();
    if (window.HP && HP.hydrateMedia) HP.hydrateMedia(app);
    if (y) window.scrollTo(0, y);
    if (fq) {
      const el = app.querySelector('[data-q="' + fq + '"][data-o="' + fo + '"]');
      if (el && !el.disabled && el.focus) el.focus({ preventScroll: true });
    }
  }

  /* ---------- Aktionen ---------- */
  function findQ(qid) {
    for (let i = 0; i < MODS.length; i++) {
      for (let j = 0; j < MODS[i].q.length; j++) {
        if (MODS[i].q[j].id === qid) return { m: MODS[i], q: MODS[i].q[j] };
      }
    }
    return null;
  }

  function save() {
    if (!canSave()) return;
    const payload = { done: state.done, ans: state.ans, ws: state.ws || {}, last: Date.now() };
    state.pending++;
    writeChain = writeChain.then(function () {
      return state.db.doc('progress/' + state.uid).set(payload);
    }).catch(function () {
      state.error = 'Speichern hat nicht geklappt. Prüfe deine Verbindung und versuche es noch einmal.';
      render();
    }).then(function () { state.pending--; });
  }

  function answer(qid, o) {
    if (answerLocked() || isNaN(o)) return;
    const f = findQ(qid);
    if (!f) return;
    const cur = state.ans[qid];
    if (cur && cur.ok) return;
    const ok = o === 0;
    const ans = Object.assign({}, state.ans);
    ans[qid] = { a: o, ok: ok, n: (cur && cur.n || 0) + 1 };
    const done = Object.assign({}, state.done);
    if (ok && !done[f.m.id] && f.m.q.every(function (x) { return ans[x.id] && ans[x.id].ok; })) {
      done[f.m.id] = Date.now();
    }
    state.ans = ans;
    state.done = done;
    state.error = '';
    save();
    render();
  }

  function completeModule(id) {
    if (answerLocked() || state.done[id]) return;
    const done = Object.assign({}, state.done);
    done[id] = Date.now();
    state.done = done;
    state.error = '';
    save();
    render();
  }

  function resetModule(id) {
    if (answerLocked()) return;
    const m = MODS.find(function (x) { return x.id === id; });
    if (!m) return;
    const ans = Object.assign({}, state.ans);
    m.q.forEach(function (q) { delete ans[q.id]; });
    const done = Object.assign({}, state.done);
    delete done[id];
    state.ans = ans;
    state.done = done;
    save();
    render();
  }

  function csvCell(v) {
    v = String(v == null ? '' : v);
    return /[;"\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }
  function exportCsv() {
    if (!state.dl) return;
    const head = ['Name', 'E-Mail', 'Fortschritt %', 'Module abgeschlossen', 'Stunden', 'Zuletzt aktiv'].concat(
      MODS.map(function (m) { return 'M' + String(m.n).padStart(2, '0') + ' ' + m.title; }));
    const rows = state.team.map(function (r) {
      const c = countDone(r.done);
      return [state.names[r.id] || 'Unbekannt', state.emails[r.id] || '', Math.round(c / TOTAL * 100), c + '/' + TOTAL, fmtHours(c), r.last ? fmtDate(r.last) : '']
        .concat(MODS.map(function (m) { return r.done[m.id] ? fmtDate(r.done[m.id]) : ''; }));
    });
    const text = '﻿' + [head].concat(rows).map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
    state.dl.save({ filename: 'schulungsnachweis-haushaltspartner.csv', data: text }).catch(function (e) {
      if (e && e.code === 'declined') return;
      state.error = 'Die Datei konnte nicht gespeichert werden.';
      render();
    });
  }

  document.addEventListener('click', function (e) {
    const a = e.target.closest ? e.target.closest('[data-wsdl]') : null;
    if (!a) return;
    const id = a.getAttribute('data-wsid'), kind = a.getAttribute('data-wsdl'), w = wsFind(id);
    const box = a.closest('.ws'), msg = box && box.querySelector('.ws-msg');
    function say(t) { if (msg) msg.textContent = t; }
    if (!w) return;
    if (kind === 'solved' && !wsOpen(id)) { say('Speichere zuerst das leere Arbeitsblatt. Danach wird die Lösung frei.'); return; }
    if (!state.dl) { say('Das Speichern von Dateien geht in dieser Ansicht nicht. Öffne die Schulung direkt in Claude im Browser.'); return; }
    const url = kind === 'empty' ? w.empty : w.solved;
    a.disabled = true; say('Datei wird vorbereitet …');
    (window.HP && HP.getFile ? HP.getFile(url) : fetch(url).then(function (r) { if (!r.ok) throw new Error('http'); return r.blob(); })).then(function (blob) {
      return state.dl.save({ filename: url.split('/').pop(), data: blob });
    }).then(function () {
      say(kind === 'empty' ? 'Gespeichert. Das Lösungsblatt ist jetzt freigeschaltet.' : 'Gespeichert.');
      if (kind === 'empty' && !wsOpen(id)) {
        wsMark(id); save();
        const cur = box.querySelector('[data-wssolved]');
        if (cur) { const tmp = document.createElement('div'); tmp.innerHTML = wsSolved(w); cur.replaceWith(tmp.firstChild); }
      }
    }).catch(function (err) {
      if (err && err.code === 'declined') say('Nicht gespeichert. Tippe noch einmal und bestätige das Speichern.');
      else say('Die Datei konnte nicht gespeichert werden. Versuche es noch einmal.');
    }).then(function () { a.disabled = false; });
  });

  document.addEventListener('click', function (e) {
    const el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    const act = el.getAttribute('data-act');
    if (act === 'answer') answer(el.getAttribute('data-q'), parseInt(el.getAttribute('data-o'), 10));
    if (act === 'complete') completeModule(el.getAttribute('data-id'));
    if (act === 'reset') resetModule(el.getAttribute('data-id'));
    if (act === 'csv') exportCsv();
    if (window.HP) {
      if (act === 'account') HP.openAccount();
      if (act === 'newuser') HP.openNewUser();
      if (act === 'resetpw') HP.openReset(el.getAttribute('data-uid'), el.getAttribute('data-nm'));
      if (act === 'deluser') HP.openDelete(el.getAttribute('data-uid'), el.getAttribute('data-nm'));
    }
  });

  /* Bilder antippen: Vollansicht mit Scrollen und Zoomen (Handy), Schließen per Button, Escape oder Tippen daneben */
  (function () {
    const lb = document.createElement('div');
    lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Bild vergrößert');
    lb.innerHTML = '<div class="lb-bar"><button type="button" class="lb-x">Schließen ✕</button></div><div class="lb-sc"><img alt=""></div>';
    document.body.appendChild(lb);
    const im = lb.querySelector('img'), sc = lb.querySelector('.lb-sc');
    function close() { lb.hidden = true; im.removeAttribute('src'); document.documentElement.style.overflow = ''; }
    lb.querySelector('.lb-x').addEventListener('click', close);
    sc.addEventListener('click', function (e) { if (e.target === sc) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });
    document.addEventListener('click', function (e) {
      const t = e.target;
      if (t && t.tagName === 'IMG' && t.closest && t.closest('.figs')) {
        im.src = t.src; im.alt = t.alt || ''; lb.hidden = false; sc.scrollTop = 0; sc.scrollLeft = 0;
        document.documentElement.style.overflow = 'hidden';
        lb.querySelector('.lb-x').focus();
      }
    });
  })();

  /* Scrollposition je Seite merken: Wer aus einem Modul zurück zur Übersicht (oder zum Fortschritt) geht, landet wieder an derselben Stelle. */
  const scrollPos = {};
  function viewKey() { const v = currentView(); return v.name === 'modul' ? 'm' + v.n : v.name; }
  let curKey = viewKey();
  window.addEventListener('scroll', function () { scrollPos[curKey] = window.scrollY; }, { passive: true });
  window.addEventListener('hashchange', function () {
    curKey = viewKey();
    const saved = curKey.charAt(0) === 'm' ? 0 : (scrollPos[curKey] || 0);
    render();
    window.scrollTo(0, saved);
    scrollPos[curKey] = saved;
  });

  /* ---------- Daten ---------- */
  function subscribeOwn() {
    const timer = setTimeout(function () {
      if (!state.definitive) { state.slow = true; render(); }
    }, 10000);
    try {
      state.db.doc('progress/' + state.uid).onSnapshot(function (snap) {
        state.ready = true;
        if (state.pending === 0) {
          const d = snap.exists ? snap.data() : null;
          state.done = d && d.done ? d.done : {};
          state.ans = d && d.ans ? d.ans : {};
          state.ws = Object.assign({}, d && d.ws ? d.ws : {}, wsLocal());
        }
        if (!snap.metadata.fromCache) {
          state.definitive = true; state.slow = false; clearTimeout(timer);
          if (!snap.exists && !state.isAdmin && canSave() && !state.registered) { state.registered = true; save(); }
        }
        render();
      }, function () {
        clearTimeout(timer);
        state.error = 'Dein gespeicherter Stand konnte nicht geladen werden.';
        state.dbError = true;
        render();
      });
    } catch (e) { clearTimeout(timer); state.dbError = true; }
  }

  function subscribeTeam() {
    try {
      state.db.collection('progress').onSnapshot(function (snap) {
        const rows = snap.docs.map(function (d) {
          const x = d.data() || {};
          return { id: d.id, done: x.done || {}, last: x.last || 0 };
        });
        state.team = rows;
        state.teamReady = true;
        const ids = rows.map(function (r) { return r.id; });
        const named = ids.length && state.user
          ? state.user.profiles(ids).then(function (ps) {
              ids.forEach(function (i) { state.names[i] = (ps[i] && ps[i].name) || ''; state.emails[i] = (ps[i] && ps[i].email) || ''; });
            }).catch(function () {})
          : Promise.resolve();
        named.then(render);
      }, function () { state.teamReady = true; render(); });
    } catch (e) { state.teamReady = true; }
  }

  async function boot() {
    render();
    const caps = await Promise.all([useCap('db'), useCap('user'), useCap('downloads')]);
    state.db = caps[0]; state.user = caps[1]; state.dl = caps[2];
    if (state.user) {
      try {
        state.me = await state.user.me();
        state.uid = state.me.id;
        state.isAdmin = await state.user.canEdit();
        const w = await state.user.can('data.write');
        state.canWrite = w !== false;
      } catch (e) { /* ohne Kennung weiter */ }
    }
    state.booted = true;
    render();
    if (state.db && state.uid) {
      subscribeOwn();
      if (state.isAdmin) subscribeTeam();
    }
  }
  boot();
})();

// Each mission: small analogy, worked example, first-error hint.
const G = [
  [
    ['Stell dir den Zellkern als Raum für Baupläne vor.', 'Eine Hautzelle hat so einen Raum. Eine Bakterienzelle hat keinen.', 'Suche die Zelle, in der die DNA in einem echten Zellkern liegt.'],
    ['Eine Pflanzenzelle hat Extras, die ein Tier nicht braucht.', 'Ein Blatt fängt Licht ein. Dafür hat seine Zellen grüne Chloroplasten.', 'Frage dich: Welches Teil sammelt Licht?'],
    ['Membran und Wand liegen außen, haben aber andere Jobs.', 'Beim Haus kontrolliert die Tür, wer hinein darf. Die Mauer hält das Haus stabil.', 'Gesucht ist die Grenze, die den Stoffaustausch kontrolliert.'],
    ['Die DNA sagt, was gebaut wird. Ribosomen bauen es.', 'Wie beim Kochen: Rezept = DNA, Kochstelle = Ribosom, Gericht = Protein.', 'Was kommt am Ende aus der Protein-Baustelle heraus?'],
    ['Ein Wasserbeutel füllt fast die ganze Pflanzenzelle.', 'Wenn er voll ist, drückt er gegen die feste Zellwand: Die Zelle bleibt prall.', 'Suche den größten hellblauen Raum im Bild.'],
    ['Grüne Ovale sind die Lichtfänger.', 'Sie benutzen Licht, Wasser und CO₂ und stellen Zucker und Sauerstoff her.', 'Tippe auf ein kleines grünes Oval.'],
    ['Der Zellkern ist das Archiv für die DNA.', 'Im vereinfachten Bild ist er ein lila Kreis; die große blaue Fläche ist die Vakuole.', 'Suche den kleinen runden Bereich mit der DNA.']
  ],
  [
    ['„Rau“ heißt: Auf der Oberfläche sitzen viele kleine Punkte.', 'Diese Punkte sind Ribosomen. Ohne sie heißt derselbe Membranbereich glattes ER.', 'Welche ER-Sorte trägt die Protein-Baustellen?'],
    ['Der Golgi ist die Packstation der Zelle.', 'Ein Protein kommt vom ER an. Der Golgi bearbeitet, sortiert und verpackt es.', 'Denke an das Verpacken eines Pakets vor dem Versand.'],
    ['Eine Pflanzenzelle hat zwei Energie-Stationen.', 'Chloroplast: Licht → Zucker + Sauerstoff. Mitochondrium: Zucker + Sauerstoff → ATP.', 'Was entsteht zuerst bei der Fotosynthese und wird dann verbraucht?'],
    ['Die Zelle hat Zimmer mit eigenen Aufgaben.', 'Im Zellkern liegt DNA. Im Mitochondrium wird ATP hergestellt. Membranen trennen die Räume.', 'Es geht um abgegrenzte Arbeitsräume.'],
    ['Innen drückt Wasser, außen hält eine feste Wand.', 'Wie ein praller Ball in einem Karton: Der Ball drückt, der Karton gibt Form.', 'Welcher Speicher drückt und welche Hülle hält dagegen?']
  ],
  [
    ['Ein Bakterium hat DNA, aber kein DNA-Zimmer.', 'Seine Haupt-DNA liegt in einem Bereich ohne Kernmembran. Dieser Bereich heißt Nukleoid.', 'Suche einen Bereich, der kein echter Zellkern ist.'],
    ['Manche Bakterien tragen einen langen Antrieb außen.', 'Eine Geißel bewegt die Zelle. Kurze Pili dienen eher als Haltehaken.', 'Welche Struktur hilft beim Schwimmen?'],
    ['Ein Plasmid ist ein Zusatz-Zettel mit Genen.', 'Auf dem Zusatz-Zettel kann zum Beispiel eine Anleitung für Antibiotikaresistenz stehen.', 'Gesucht ist ein kleiner DNA-Ring, keine Hülle.'],
    ['Jede Teilung verdoppelt die Zahl.', 'Start 1 → nach 1 Teilung 2 → nach 2 Teilungen 4 → nach 3 Teilungen 8.', 'Rechne mit „mal 2“, nicht mit „plus 2“.'],
    ['Die Kurve wird bei jeder Teilung steiler.', 'Schritt 0 = 1, Schritt 1 = 2, Schritt 2 = 4. Auf die x-Achse kommen die Schritte.', 'Welche Zahlen entstehen durch wiederholtes Verdoppeln?'],
    ['In echt ist ein Glas irgendwann voll.', 'Wenn Nahrung oder Platz fehlen, können sich weniger Bakterien weiter teilen.', 'Denke an etwas, das beim Wachsen verbraucht wird.'],
    ['Auch einfache Zellen müssen Proteine bauen.', 'Bakterien haben dafür Ribosomen. Einen Zellkern oder Golgi-Apparat besitzen sie nicht.', 'Suche eine Protein-Baustelle, die beide Zelltypen brauchen.'],
    ['Langer Faden = Antrieb; kurze Härchen = Halt.', 'Ein Bakterium nutzt die lange Geißel zur Fortbewegung.', 'Suche den langen blauen Faden am Rand.'],
    ['Eine Zelle muss erst ihre Bauanleitung kopieren.', 'Erst DNA-Kopie, dann Einschnürung in der Mitte, zuletzt zwei getrennte Zellen.', 'Bevor zwei Tochterzellen entstehen, brauchen beide DNA.']
  ],
  [
    ['Ein Gen ist ein Stück aus einem langen Bauplan.', 'Die DNA ist das ganze Buch. Ein Gen ist ein bestimmtes Rezept darin.', 'Gesucht ist ein Teil der DNA, nicht das ganze Lebewesen.'],
    ['Nicht die Menge der Buchstaben zählt, sondern ihre Reihenfolge.', '„ATG“ und „TAG“ haben dieselben Basen, aber eine andere Reihenfolge.', 'Frage dich, was bei „ATG“ und „TAG“ verschieden ist.'],
    ['DNA-Basen passen wie feste Puzzleteile.', 'Beispiel: A G C bekommt als Gegenstrang T C G.', 'Ersetze jede Base einzeln: A↔T und G↔C.'],
    ['Arbeite Buchstabe für Buchstabe, nicht auf einmal.', 'Beispiel: C A T → G T A.', 'Beginne links: Was ist der Partner von C?']
  ],
  [
    ['Transkription ist eine Abschrift der DNA.', 'Die RNA-Polymerase fährt am DNA-Matrizenstrang entlang und setzt passende RNA-Basen ein.', 'Gesucht ist das Enzym, das abschreibt.'],
    ['RNA nutzt U statt T.', 'DNA-Matrize T A G → mRNA A U C. Jeder Buchstabe bekommt seinen Partner.', 'Beim DNA-A im Matrizenstrang setzt du in der RNA U ein.'],
    ['Ein Codon ist ein Paket aus drei RNA-Buchstaben.', '„AUG“ ist ein Codon. „AUG UUU“ sind zwei Codons.', 'Zähle die Buchstaben in „AUG“.'],
    ['Eine tRNA ist ein Lieferwagen für einen Baustein.', 'Das Ribosom liest ein Codon; die passende tRNA bringt die passende Aminosäure.', 'Was ist der einzelne Baustein eines Proteins?'],
    ['Lies die mRNA in Dreiergruppen.', 'AUG | UUU | UAA heißt Start/Methionin | Phenylalanin | Stopp.', 'Ein Stoppcodon liefert keine Aminosäure.'],
    ['Erst kopieren, dann übersetzen.', 'DNA im Kern → mRNA-Kopie → Ribosom liest sie → Aminosäurekette.', 'Die mRNA muss entstehen, bevor ein Ribosom sie lesen kann.'],
    ['Die Code-Sonne benutzt RNA, nicht DNA.', 'Bei GCU liest du G innen, dann C, dann U außen: Das ergibt Alanin.', 'Teile die Folge in Dreiergruppen und höre beim Stoppcodon auf.'],
    ['Beim codierenden DNA-Strang ist Abschreiben besonders leicht.', 'Codierende DNA A T G → mRNA A U G. Nur T wird zu U.', 'Hier ist der codierende Strang gegeben, nicht der Matrizenstrang.']
  ],
  [
    ['Die DNA bleibt im Zellkern. Eine Kopie geht auf Reisen.', 'Das Insulin-Gen wird als mRNA abgeschrieben. Die mRNA passt durch eine Kernpore.', 'Was ist die bewegliche Kopie der Information?'],
    ['Das raue ER ist die erste Insulin-Werkbank.', 'Seine Ribosomen bauen die erste Kette: Präproinsulin.', 'Wo sitzen die Ribosomen für exportierte Proteine?'],
    ['Insulin wird nicht sofort fertig gebaut.', 'Zuerst Präproinsulin, nach Entfernen des Signalstücks Proinsulin, dann reifes Insulin.', '„Prä“ ist die früheste Vorstufe.'],
    ['Ein Vesikel ist ein Liefer-Bläschen.', 'Es verschmilzt mit der Zellmembran und kippt Insulin nach außen. Das heißt Exocytose.', 'Wie heißt das Abgeben aus einem Vesikel?'],
    ['Verfolge das Insulin wie ein Paket.', 'Bauplan im Zellkern → Bau am rauen ER → Transportbläschen → Golgi → Abgabe.', 'Der Golgi kann erst bearbeiten, nachdem das Protein hergestellt wurde.']
  ],
  [
    ['Die erste RNA-Kopie braucht noch Feinschliff.', 'Vor Kappe, Schwanz und Spleißen heißt sie prä-mRNA. Danach ist sie reife mRNA.', '„Prä“ bedeutet „vorher“.'],
    ['Beim Spleißen werden Stücke herausgeschnitten.', 'Exon 1 – Intron – Exon 2 wird zu Exon 1 – Exon 2.', 'Welche Stücke bleiben in der fertigen Nachricht?'],
    ['Kappe und Schwanz schützen die Nachricht.', 'Wie Schutzkappen an beiden Enden: Die mRNA wird nicht so leicht abgebaut.', 'Welche Nachricht soll länger nutzbar bleiben?'],
    ['Proinsulin hat ein Verbindungsstück, das später wegkommt.', 'Nach Entfernung des C-Peptids bleiben die A- und B-Kette verbunden: reifes Insulin.', 'Gesucht ist das Verbindungsstück zwischen A- und B-Kette.'],
    ['Drei Bearbeitungen machen die RNA einsatzbereit.', 'Vorne Kappe, hinten Poly-A-Schwanz und innen Introns entfernen: Das ist die Prozessierung.', 'Denke an Schutz an beiden Enden und das Herausschneiden von Introns.']
  ]
];

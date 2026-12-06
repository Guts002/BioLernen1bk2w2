const U=[
{id:'zellen',icon:'🧫',title:'Zellen erkennen',sub:'Tier, Pflanze und Bauteile',m:[
['Eine Zelle ist wie eine winzige Werkstatt. Im <strong>Zellkern</strong> liegt die DNA-Bauanleitung. Zellen mit Zellkern heißen <strong>eukaryotisch</strong>.','Welche Zelle ist eukaryotisch?',['Bakterienzelle','Tierzelle','Beide'],1,'Tierzellen haben einen Zellkern. Bakterien haben keinen.'],
['Pflanzenzellen haben <strong>Zellwand</strong>, <strong>Chloroplasten</strong> und eine große <strong>Vakuole</strong>. Tierzellen haben diese drei Dinge nicht.','Woran erkennst du sicher eine Pflanzenzelle?',['Chloroplast','Zellkern','Mitochondrium'],0,'Chloroplasten gibt es in Pflanzenzellen, aber nicht in Tierzellen.'],
['Die <strong>Zellmembran</strong> ist der Türsteher: Sie regelt den Stoffaustausch. Die <strong>Zellwand</strong> ist die feste Stütze außen.','Wer ist der „Türsteher“?',['Zellwand','Zellmembran','Zellkern'],1,'Die Membran kontrolliert, welche Stoffe hinein- und hinauskommen.'],
['Der <strong>Zellkern</strong> enthält DNA. <strong>Ribosomen</strong> stellen Proteine her. Das <strong>Cytoplasma</strong> ist die gelartige Flüssigkeit der Zelle.','Was stellen Ribosomen her?',['Proteine','Licht','Zellwände'],0,'Ribosomen setzen Aminosäuren zu Proteinen zusammen.'],
['Die <strong>Vakuole</strong> speichert Wasser und Stoffe. Sie drückt von innen gegen die Zellwand und hält die Pflanzenzelle stabil.','Tippe auf die große Vakuole.','plant','vakuole','Der große blaue Raum ist die Vakuole.'],
['Die grünen ovalen Organellen sind <strong>Chloroplasten</strong>. Sie fangen Licht für die Fotosynthese ein.','Tippe auf einen Chloroplasten.','plant','chloroplast','Die grünen Ovale sind Chloroplasten.'],
['Der <strong>Zellkern</strong> enthält die DNA. Im Bild ist er als lila Kreis dargestellt.','Tippe auf den Zellkern.','plant','zellkern','Der lila Kreis ist der Zellkern.']],
},
{id:'organellen',icon:'⚙️',title:'Zell-Werkstatt',sub:'Was die Organellen tun',m:[
['Das <strong>raue ER</strong> trägt Ribosomen und hilft beim Proteinbau. Das <strong>glatte ER</strong> bildet Lipide und baut Gifte ab.','Auf welchem ER sitzen Ribosomen?',['Glattes ER','Raues ER','Auf keinem'],1,'Die Ribosomen lassen das raue ER rau aussehen.'],
['Der <strong>Golgi-Apparat</strong> bearbeitet und verpackt Proteine. <strong>Vesikel</strong> sind kleine Transportbläschen.','Wer verpackt Proteine für den Versand?',['Golgi-Apparat','Chloroplast','Zellwand'],0,'Der Golgi-Apparat verändert, sortiert und verpackt Proteine.'],
['Im <strong>Chloroplasten</strong> entstehen mit Licht aus Wasser und CO₂ Zucker und Sauerstoff. Das <strong>Mitochondrium</strong> nutzt Zucker und Sauerstoff zur Gewinnung von ATP.','Was liefert der Chloroplast dem Mitochondrium?',['Zucker und Sauerstoff','Nur ATP','DNA'],0,'Zucker und Sauerstoff aus der Fotosynthese können bei der Zellatmung genutzt werden.'],
['<strong>Kompartimente</strong> sind durch Membranen getrennte Arbeitsräume. So können verschiedene Abläufe unter passenden Bedingungen stattfinden.','Was heißt Kompartimentierung?',['Die Zelle teilt sich','Die Zelle hat getrennte Arbeitsräume','Alles liegt in einem Raum'],1,'Zum Beispiel ist der Zellkern vom Cytoplasma abgegrenzt.'],
['Wasser in der großen Vakuole erzeugt Druck. Die feste Zellwand hält dagegen.','Was gibt der Pflanzenzelle zusammen Stabilität?',['Vakuole und Zellwand','DNA und Ribosom','Golgi und Vesikel'],0,'Vakuolendruck und Zellwand arbeiten zusammen.']]},
{id:'bakterien',icon:'🦠',title:'Bakterien-Labor',sub:'Aufbau, Teilung und Wachstum',m:[
['Bakterien sind <strong>Prokaryoten</strong>. Ihre DNA liegt ohne Zellkern im <strong>Nukleoid</strong>. Manche besitzen kleine DNA-Ringe: <strong>Plasmide</strong>.','Wo liegt die Haupt-DNA?',['Im Zellkern','Im Nukleoid','Im Chloroplast'],1,'Das Nukleoid ist ein Bereich, aber kein echter Zellkern.'],
['Bakterien haben Membran, meist Zellwand, Cytoplasma und Ribosomen. Manche haben Kapsel, Pili und Geißeln. Mitochondrien und Chloroplasten fehlen.','Womit kann sich ein Bakterium fortbewegen?',['Geißel','Vakuole','Golgi-Apparat'],0,'Geißeln dienen der Fortbewegung; Pili oft dem Anheften.'],
['Die <strong>Kapsel</strong> schützt und hilft beim Anheften. <strong>Pili</strong> sind kurze Härchen. Ein <strong>Plasmid</strong> kann Zusatzgene tragen.','Was kann Gene für Antibiotikaresistenz tragen?',['Plasmid','Kapsel','Geißel'],0,'Plasmide sind zusätzliche kleine DNA-Ringe.'],
['Bei der <strong>Zweiteilung</strong> wird aus einem Bakterium zwei. Danach vier, acht und so weiter.','Wie viele sind es nach 4 Teilungen, wenn du mit 1 startest?',['4','8','16'],2,'1 → 2 → 4 → 8 → 16. Formel: 2 hoch Anzahl der Teilungen.'],
['Für ein Wachstumsdiagramm: x-Achse = Teilungsschritt, y-Achse = Anzahl Bakterien. Bei idealen Bedingungen verdoppelt sich die Anzahl.','Welche Werte passen zu den Schritten 0, 1, 2 und 3?',['1, 2, 4, 8','1, 2, 3, 4','2, 4, 6, 8'],0,'Jeder Schritt verdoppelt die Zahl. Nach 10 Teilungen: 1024.','chart'],
['In der Realität werden Nahrung und Platz knapp. Abfallstoffe sammeln sich an. Temperatur und Wasser beeinflussen das Wachstum.','Warum flacht echtes Bakterienwachstum oft ab?',['Bakterien bekommen Zellkerne','Ressourcen werden knapp','2 hoch 10 ist 0'],1,'Nahrung, Platz und günstige Bedingungen sind begrenzt.'],
['Ein Bakterium ist einfacher gebaut als eine Tierzelle: kein Zellkern, kein raues ER, kein Golgi und keine Mitochondrien. Ribosomen haben beide.','Was besitzen beide Zelltypen?',['Ribosomen','Zellkern','Golgi-Apparat'],0,'Bakterien und eukaryotische Zellen besitzen Ribosomen.'],
['Die lange <strong>Geißel</strong> ist ein Antrieb. Die kurzen <strong>Pili</strong> helfen beim Anheften.','Tippe auf die Geißel.','bacterium','geissel','Der lange blaue Faden rechts ist die Geißel.'],
['Vor der Zweiteilung wird die Bakterien-DNA kopiert. Dann schnürt sich die Zelle ein und trennt sich.','Bringe die Zweiteilung in die richtige Reihenfolge.','order',['DNA wird verdoppelt','Zelle schnürt sich ein','Zwei Tochterzellen entstehen'],'Erst DNA-Kopie, dann Einschnürung, dann zwei Zellen.']]},
{id:'dna',icon:'🧬',title:'DNA-Code',sub:'Gene und Basenpaare',m:[
['DNA sieht wie eine verdrehte Leiter aus: die <strong>Doppelhelix</strong>. Ein <strong>Gen</strong> ist ein Abschnitt der DNA mit einer Bauanleitung.','Was ist ein Gen?',['Ein DNA-Abschnitt','Ein Bakterium','Eine Aminosäure'],0,'Die Basenfolge eines Gens enthält Information.'],
['Die Reihenfolge der DNA-Basen speichert Information. DNA ist mit Proteinen verpackt und wird bei der Zellteilung als <strong>Chromosom</strong> sichtbar.','Was speichert die Information?',['Die Farbe','Die Basenabfolge','Die Zellgröße'],1,'Wie Buchstaben im Text: Ihre Reihenfolge verändert die Botschaft.'],
['In DNA passen immer <strong>A zu T</strong> und <strong>G zu C</strong>.','Ergänze zum DNA-Strang A T G C den Gegenstrang.','input','TACG','A↔T und G↔C. Deshalb passt TACG.'],
['Jede Base hat ihren festen Partner. Ein einzelner DNA-Strang reicht also, um den zweiten zu ergänzen.','Welcher Gegenstrang passt zu C G A A T?','input','GCTTA','C→G, G→C, A→T, A→T, T→A.']]},
{id:'protein',icon:'🔤',title:'Protein-Maschine',sub:'Abschreiben und Übersetzen',m:[
['Im Zellkern macht die <strong>RNA-Polymerase</strong> vom DNA-Matrizenstrang eine mRNA-Kopie: <strong>Transkription</strong>. RNA nutzt <strong>U statt T</strong>.','Welches Enzym schreibt mRNA?',['RNA-Polymerase','Ribosom','Insulin'],0,'Die RNA-Polymerase liest den Matrizenstrang ab.'],
['Beim Abschreiben vom Matrizenstrang gilt: DNA A→RNA U, T→A, G→C, C→G.','DNA-Matrizenstrang: T A C. Wie lautet die mRNA?','input','AUG','T→A, A→U, C→G. AUG ist auch das Startcodon.'],
['mRNA verlässt den Zellkern durch eine Kernpore. Das <strong>Ribosom</strong> übersetzt sie in ein Protein: <strong>Translation</strong>. Drei mRNA-Basen sind ein <strong>Codon</strong>.','Wie viele Basen hat ein Codon?',['1','2','3'],2,'Ein Codon besteht aus drei mRNA-Basen.'],
['<strong>tRNA</strong> bringt passende Aminosäuren zum Ribosom. Die <strong>Code-Sonne</strong> liest du von innen nach außen mit mRNA-Basen.','Was bringt die tRNA?',['Eine Aminosäure','Einen Zellkern','Ein Chromosom'],0,'Die tRNA trägt eine Aminosäure und hat ein passendes Anticodon.'],
['<strong>AUG</strong> startet und steht für Methionin. <strong>UUU</strong> steht für Phenylalanin. <strong>UAA</strong> ist Stopp und liefert keine Aminosäure.','Was bedeutet AUG UUU UAA?',['Methionin – Phenylalanin – Stopp','Methionin – Stopp – Phenylalanin','Drei Aminosäuren'],0,'AUG startet, UUU liefert Phenylalanin, UAA beendet die Translation.'],
['Erst wird DNA zu mRNA abgeschrieben. Danach wird mRNA am Ribosom übersetzt.','Bringe die Schritte in die richtige Reihenfolge.','order',['DNA-Gen im Zellkern','Transkription: mRNA entsteht','Translation am Ribosom','Aminosäurekette entsteht'],'DNA → mRNA → Ribosom → Protein.'],
['Die Code-Sonne benutzt <strong>mRNA-Codons</strong>. GCU steht für Alanin, UGG für Tryptophan und UAA für Stopp. Lies immer drei Basen zusammen.','mRNA: AUG GCU UGG UAA. Welche Aminosäuren entstehen?',['Methionin – Alanin – Tryptophan','Methionin – Glycin – Tryptophan','Methionin – Alanin – Stopp – Tryptophan'],0,'AUG = Methionin, GCU = Alanin, UGG = Tryptophan. UAA ist Stopp.'],
['Bei einer DNA-Aufgabe musst du wissen, welcher Strang gegeben ist. Der <strong>codierende Strang</strong> sieht wie mRNA aus, nur steht in der DNA T statt U.','Codierender DNA-Strang: A T G G C T. Wie lautet die mRNA?','input','AUGGCU','Beim codierenden Strang ersetzt du T durch U. Beim Matrizenstrang bildest du den Gegenstrang.']]},
{id:'insulin',icon:'📦',title:'Insulin-Mission',sub:'Vom Gen bis ins Blut',m:[
['Insulin entsteht in <strong>Beta-Zellen der Bauchspeicheldrüse</strong>. Im Zellkern wird vom Insulin-Gen mRNA hergestellt.','Was verlässt als Bauplan-Kopie den Zellkern?',['mRNA','Fertiges Insulin','Chromosom'],0,'Die DNA bleibt im Kern; die mRNA geht durch eine Kernpore hinaus.'],
['Ribosomen am <strong>rauen ER</strong> lesen die mRNA. Die erste Insulin-Vorstufe heißt <strong>Präproinsulin</strong>.','Wo entsteht Präproinsulin?',['Am Ribosom des rauen ER','Im Chloroplasten','In der Zellwand'],0,'Die Translation findet an den Ribosomen des rauen ER statt.'],
['Im ER wird ein Signalstück entfernt: <strong>Präproinsulin → Proinsulin</strong>. Im Golgi-Bereich wird weiter verarbeitet: <strong>Proinsulin → Insulin</strong>.','Ordne die Insulin-Stufen.','order',['Präproinsulin','Proinsulin','Insulin'],'Präproinsulin am rauen ER → Proinsulin im ER → reifes Insulin nach weiterer Verarbeitung.'],
['Vesikel bringen Protein vom ER zum Golgi. Andere Vesikel bringen fertiges Insulin zur Membran. Dort wird es per <strong>Exocytose</strong> ins Blut abgegeben.','Wie verlässt Insulin die Zelle?',['Exocytose','Durch einen Chloroplasten','Als DNA'],0,'Ein Vesikel verschmilzt mit der Zellmembran und gibt Insulin ab.'],
['Der ganze Weg ähnelt einem Paket: Bauplan → Kopie → Herstellung → Bearbeitung → Versand.','Ordne den Weg des Insulins.','order',['Zellkern: mRNA','Ribosom am rauen ER','Transportvesikel','Golgi-Apparat','Exocytose ins Blut'],'Zellkern → raues ER → Vesikel → Golgi → Exocytose.']]},
{id:'bonus',icon:'⭐',title:'Bonus-Level',sub:'mRNA-Reifung und Insulin-Feinschliff',m:[
['Die erste RNA-Kopie heißt <strong>prä-mRNA</strong>. Sie wird im Zellkern bearbeitet.','Wie heißt die noch unfertige RNA?',['prä-mRNA','tRNA','Chromosom'],0,'„Prä“ bedeutet „vorher“, also vor der Prozessierung.'],
['Drei Schritte: vorne <strong>5′-Kappe</strong>, hinten <strong>Poly-A-Schwanz</strong>, dazwischen <strong>Spleißen</strong>: Introns raus, Exons zusammen.','Was passiert beim Spleißen?',['Introns raus, Exons zusammen','Alle Exons raus','mRNA wird DNA'],0,'Exons bleiben für die fertige mRNA erhalten.'],
['Kappe und Poly-A-Schwanz schützen mRNA vor Abbau und helfen bei Transport und Nutzung.','Was schützen Kappe und Poly-A-Schwanz?',['mRNA','Zellwand','Chloroplast'],0,'Sie machen die mRNA stabiler.'],
['Präproinsulin verliert im ER sein Signalstück. Proinsulin faltet sich. Bei der Reifung wird das <strong>C-Peptid</strong> entfernt; die A- und B-Kette bleiben verbunden.','Was wird bei der Reifung von Proinsulin abgespalten?',['C-Peptid','Zellkern','mRNA-Kappe'],0,'Reifes Insulin besteht aus verbundener A- und B-Kette.'],
['Die prä-mRNA wird im Zellkern reif gemacht: Kappe anbringen, Poly-A-Schwanz anhängen, Introns entfernen und Exons verbinden.','Welche drei Veränderungen gehören zur mRNA-Prozessierung?',['Kappe, Poly-A-Schwanz, Spleißen','Kappe, DNA-Teilung, Zellwand','Spleißen, Translation, Exocytose'],0,'Kappe und Poly-A-Schwanz schützen; Spleißen entfernt Introns und verbindet Exons.']]}];
const KEY = 'bioquest-progress-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const S = {done: saved.done || {}, wrong: saved.wrong || {}, xp: saved.xp || 0, unit: null, step: 0, pick: null, order: null, passed: false, phase: 'concept'};
const $ = q => document.querySelector(q);
const total = U.reduce((n,u) => n + u.m.length, 0);
const k = (u,i) => u.id + '-' + i;
const completed = u => u.m.filter((_,i) => S.done[k(u,i)]).length;
const done = () => Object.values(S.done).filter(Boolean).length;
const esc = x => String(x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function save() {
  localStorage.setItem(KEY, JSON.stringify({done:S.done,wrong:S.wrong,xp:S.xp}));
  window.dispatchEvent(new Event('bioquest:progress'));
}
function chrome() {
  $('#xp').textContent = '✦ ' + S.xp + ' XP';
  $('#counter').textContent = done() + ' / ' + total;
  $('#side').innerHTML = `<h2>Dein Lernpfad</h2><p class="muted">${done()} von ${total} Missionen geschafft</p><div class="track"><i style="width:${100 * done()/total}%"></i></div><nav class="nav">${U.map((u,i) => `<button data-unit="${i}" class="${S.unit === i ? 'active' : ''} ${completed(u) === u.m.length ? 'done' : ''}"><span class="number">${completed(u) === u.m.length ? '✓' : i+1}</span><span>${u.title}<small>${completed(u)} / ${u.m.length}</small></span></button>`).join('')}</nav>`;
  document.querySelectorAll('[data-unit]').forEach(b => b.onclick = () => open(Number(b.dataset.unit)));
}
function render() { chrome(); S.unit === null ? home() : lesson(); }
function home() {
  let misses = Object.keys(S.wrong).filter(x => S.wrong[x] && !S.done[x]);
  $('#main').innerHTML = `<section class="hero"><div class="eyebrow">Dein Bio-Abenteuer</div><h1>Erst kapieren. Dann ausprobieren.</h1><p>Jede Mini-Mission zeigt dir eine Idee und ein gelöstes Beispiel. Danach bist du dran. Bei Fehlern gibt es einen Denkanstoß.</p><div class="badges"><span class="badge">🧠 ${U.length} Levels</span><span class="badge">🎯 ${total} Missionen</span></div></section><div class="content"><h2>Wähle ein Level</h2><p class="muted">Ein Schritt nach dem anderen. Du bestimmst das Tempo.</p><div class="grid">${U.map((u,i) => `<button class="card" data-open="${i}"><span class="icon">${u.icon}</span><h3>${u.title}</h3><p>${u.sub}</p><div class="track"><i style="width:${100*completed(u)/u.m.length}%"></i></div><small>${completed(u)} / ${u.m.length} geschafft</small></button>`).join('')}</div>${misses.length ? `<div class="review"><h3>🔁 Noch mal anschauen</h3><p>${misses.length} offene Mission${misses.length === 1 ? '' : 'en'} mit einem Fehler. Die Erklärung ist jederzeit da.</p><button class="secondary" id="review">Zur ersten offenen Mission</button></div>` : ''}<button class="reset" id="reset">Fortschritt zurücksetzen</button></div>`;
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => open(Number(b.dataset.open)));
  $('#reset').onclick = () => { if(confirm('Gesamten Fortschritt zurücksetzen?')) { S.done={};S.wrong={};S.xp=0;save();render(); } };
  if (misses.length) $('#review').onclick = () => { let [id,step]=misses[0].split('-'); open(U.findIndex(u=>u.id===id),Number(step)); };
}
function open(i, step) {
  S.unit = i;
  S.step = step ?? Math.max(0, U[i].m.findIndex((_,j) => !S.done[k(U[i],j)]));
  S.pick = null; S.order = null; S.passed = false; S.phase = 'concept';
  render(); scrollTo({top:0,behavior:'smooth'});
}
function lesson() {
  const u = U[S.unit], m = u.m[S.step], guide = G[S.unit][S.step];
  const phases = ['Verstehen', 'Beispiel', 'Du bist dran'];
  const active = {concept:0,example:1,try:2}[S.phase];
  $('#main').innerHTML = `<div class="content"><div class="row"><div class="eyebrow">${u.icon} Level ${S.unit+1} · Mission ${S.step+1}/${u.m.length}</div><button class="back" id="back">Levelkarte</button></div><h1 class="title">${u.title}</h1><p class="muted">${u.sub}</p><div class="dots">${u.m.map((_,i) => `<i class="${S.done[k(u,i)]?'done':''} ${i===S.step?'now':''}"></i>`).join('')}</div><div class="learn-path" aria-label="Lernschritte">${phases.map((p,i) => `<span class="${i===active?'active':''} ${i<active?'past':''}">${i+1} ${p}</span>`).join('')}</div><div id="lesson-body"></div></div>`;
  $('#back').onclick = () => { S.unit=null; render(); };
  if (S.phase === 'concept') concept(m,guide,u);
  else if (S.phase === 'example') example(m,guide,u);
  else practice(m,guide,u);
}
function setPhase(phase) { S.phase=phase; lesson(); scrollTo({top:0,behavior:'smooth'}); }
function concept(m,guide,u) {
  $('#lesson-body').innerHTML = `<div class="teach-intro"><span class="teach-icon" aria-hidden="true">${u.icon}</span><div class="eyebrow">Eine Sache verstehen</div><div class="story">${m[0]}</div><p class="teach-hook">${esc(guide[0])}</p></div><div class="actions"><button class="primary" id="show-example">Zeig mir ein Beispiel</button><button class="secondary" id="skip-concept">Ich kenne das schon</button></div><p class="note">💡 Nur eine Idee auf einmal. Du kannst jederzeit zurück.</p>`;
  $('#show-example').onclick = () => setPhase('example');
  $('#skip-concept').onclick = () => setPhase('try');
}
function toyType() {
  const id = U[S.unit].id + '-' + S.step;
  return ({'bakterien-3':'double','dna-2':'pair','protein-1':'transcribe','insulin-4':'route'})[id];
}
function toyMarkup(type) {
  if (type === 'double') return `<div class="toy" id="toy"><div class="toy-title">Probier die Teilung aus</div><div class="microbes" id="microbes">🦠</div><p id="toy-result">Start: 1 Bakterium</p><button class="secondary" id="toy-action">Einmal teilen</button></div>`;
  if (type === 'pair') return `<div class="toy" id="toy"><div class="toy-title">Baue ein Basenpaar</div><div class="base-buttons">${['A','T','G','C'].map(x=>`<button data-base="${x}">${x}</button>`).join('')}</div><p id="toy-result">Tippe auf eine DNA-Base.</p></div>`;
  if (type === 'transcribe') return `<div class="toy" id="toy"><div class="toy-title">Schreibe eine RNA-Base ab</div><p>DNA-Matrize: <strong>A</strong></p><div class="base-buttons">${['A','U','G','C'].map(x=>`<button data-rna="${x}">${x}</button>`).join('')}</div><p id="toy-result">Welche RNA-Base passt zu DNA-A?</p></div>`;
  if (type === 'route') return `<div class="toy" id="toy"><div class="toy-title">Folge dem Insulin-Paket</div><div class="route-buttons">${['Zellkern','Raues ER','Vesikel','Golgi','Blut'].map((x,i)=>`<button data-route="${i}">${x}</button>`).join('')}</div><p id="toy-result">Tippe die Stationen an.</p></div>`;
  return '';
}
function bindToy(type) {
  if (!type) return;
  const out = $('#toy-result');
  if (type === 'double') {
    let n=0;
    $('#toy-action').onclick=()=>{n=Math.min(n+1,5);$('#microbes').textContent='🦠'.repeat(2**n);out.textContent=`Nach ${n} Teilung${n===1?'':'en'}: ${2**n} Bakterien`;if(n===5)$('#toy-action').disabled=true;};
  } else if (type === 'pair') {
    const pairs={A:'T',T:'A',G:'C',C:'G'};
    document.querySelectorAll('[data-base]').forEach(b=>b.onclick=()=>{out.innerHTML=`${b.dataset.base} passt zu <strong>${pairs[b.dataset.base]}</strong>.`;});
  } else if (type === 'transcribe') {
    document.querySelectorAll('[data-rna]').forEach(b=>b.onclick=()=>{out.textContent=b.dataset.rna==='U'?'Genau! Bei RNA passt U zu DNA-A.':'Fast. RNA hat kein T. Zu DNA-A passt U.';});
  } else if (type === 'route') {
    const words=['Hier liegt das Insulin-Gen.','Hier wird die erste Protein-Kette gebaut.','Das Bläschen transportiert die Vorstufe.','Hier wird weiter bearbeitet und verpackt.','Hier kommt das fertige Insulin an.'];
    document.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>{out.textContent=words[Number(b.dataset.route)];document.querySelectorAll('[data-route]').forEach(x=>x.classList.toggle('selected',x===b));});
  }
}
function example(m,guide,u) {
  const type=toyType();
  $('#lesson-body').innerHTML=`<div class="worked"><div class="eyebrow">Ich mach es einmal vor</div><h2>So denke ich:</h2><p>${esc(guide[1])}</p></div>${toyMarkup(type)}<div class="actions"><button class="primary" id="now-you">Jetzt probiere ich</button><button class="secondary" id="to-concept">Erklärung zurück</button></div><p class="note">💡 Du musst nichts auswendig können, bevor du es probierst.</p>`;
  bindToy(type);
  $('#now-you').onclick=()=>setPhase('try');
  $('#to-concept').onclick=()=>setPhase('concept');
}
function practice(m,guide,u) {
  $('#lesson-body').innerHTML=`<div class="practice-head"><div class="q-label">Jetzt du</div><h2 class="question">${esc(m[1])}</h2></div><div id="task"></div><div id="feedback" aria-live="polite"></div><div class="actions" id="actions"></div><button class="explain-link" id="back-example">Beispiel noch mal ansehen</button><p class="note">💡 Kein Zeitdruck. Ein Versuch ist schon Lernen.</p>`;
  $('#back-example').onclick=()=>setPhase('example');
  task(); actions();
}
function isChoice(m) { return Array.isArray(m[2]); }
function diagram(kind) {
  if(kind==='bacterium')return `<div class="diagram"><svg viewBox="0 0 500 290" role="img" aria-label="Bakterienzelle mit anklickbaren Teilen"><ellipse cx="220" cy="145" rx="185" ry="104" fill="#e1f3ce" stroke="#70aa4e" stroke-width="12"/><ellipse cx="220" cy="145" rx="170" ry="90" fill="#f0f9e8" stroke="#58b1aa" stroke-width="5"/><path data-part="geissel" d="M390 145 C445 100 420 230 485 180" fill="none" stroke="#3889d7" stroke-width="13" stroke-linecap="round"/><path data-part="nukleoid" d="M120 144 C170 70 260 210 310 113 C275 90 200 200 140 120" fill="none" stroke="#aa6ad1" stroke-width="10"/><circle data-part="plasmid" cx="311" cy="183" r="18" fill="none" stroke="#e89236" stroke-width="8"/><path data-part="pili" d="M105 55 l-16 -23 M175 42 l-4 -28 M270 47 l8 -28 M83 215 l-18 17 M274 240 l10 22" stroke="#5a9b5b" stroke-width="8" stroke-linecap="round"/></svg><small>Tippe auf das gesuchte Zellteil.</small></div>`;
  return `<div class="diagram"><svg viewBox="0 0 500 290" role="img" aria-label="Pflanzenzelle mit anklickbaren Organellen"><rect x="12" y="12" width="476" height="266" rx="33" fill="#b9ef6a" stroke="#5d9c31" stroke-width="10"/><rect x="29" y="29" width="442" height="232" rx="26" fill="#d9f9e3" stroke="#4fba89" stroke-width="5"/><ellipse data-part="vakuole" cx="276" cy="143" rx="130" ry="94" fill="#93d4f4" stroke="#3b99cc" stroke-width="4"/><circle data-part="zellkern" cx="100" cy="140" r="44" fill="#a99cf0" stroke="#6e5fc8" stroke-width="4"/><ellipse data-part="chloroplast" cx="95" cy="63" rx="28" ry="17" fill="#42b65c" stroke="#238044" stroke-width="4"/><ellipse data-part="chloroplast" cx="94" cy="221" rx="28" ry="17" fill="#42b65c" stroke="#238044" stroke-width="4"/><ellipse data-part="mitochondrium" cx="420" cy="217" rx="28" ry="15" fill="#ff9f72" stroke="#de7045" stroke-width="4"/></svg><small>Tippe auf das gesuchte Zellteil.</small></div>`;
}
function chart() {
  return `<div class="mini-chart"><svg viewBox="0 0 420 205" role="img" aria-label="Bakterienwachstum: x-Achse Teilungsschritt, y-Achse Anzahl Bakterien"><line x1="45" y1="20" x2="45" y2="165" stroke="#56728d" stroke-width="3"/><line x1="45" y1="165" x2="390" y2="165" stroke="#56728d" stroke-width="3"/><text x="3" y="17" font-size="12" fill="#536d8b">Anzahl</text><text x="276" y="197" font-size="12" fill="#536d8b">Teilungsschritt</text><polyline points="50,155 140,145 230,123 320,78" fill="none" stroke="#62b848" stroke-width="4"/>${[0,1,2,3].map((n,i)=>`<circle cx="${50+i*90}" cy="${[155,145,123,78][i]}" r="5" fill="#327c2b"/><text x="${47+i*90}" y="184" font-size="12">${n}</text><text x="${56+i*90}" y="${[145,135,113,68][i]}" font-size="13" font-weight="bold">${[1,2,4,8][i]}</text>`).join('')}</svg><small>x: Teilungsschritt · y: Anzahl Bakterien</small></div>`;
}
function task() {
  let m=U[S.unit].m[S.step],e=$('#task');
  if(isChoice(m)){
    e.innerHTML=(m[5]==='chart'?chart():'')+`<div class="choices">${m[2].map((v,i)=>`<button class="choice ${S.pick===i?'selected':''}" data-pick="${i}"><b>${'ABC'[i]}</b>${esc(v)}</button>`).join('')}</div>`;
    e.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{if(S.passed)return;S.pick=Number(b.dataset.pick);task();actions();});
  }else if(m[2]==='input'){
    e.innerHTML=`<label class="sr" for="answer">Deine Antwort</label><input id="answer" class="answer" placeholder="Basenfolge" value="${esc(S.pick||'')}" autocomplete="off" spellcheck="false" maxlength="30"><p class="hint">Leerzeichen sind egal. DNA: A, T, G, C · RNA: A, U, G, C</p>`;
    $('#answer').oninput=e=>{S.pick=e.target.value;actions();};
    $('#answer').onkeydown=e=>{if(e.key==='Enter')check();};
  }else if(m[2]==='order'){
    S.order??=[...m[3]].reverse();
    e.innerHTML=`<div class="seq">${S.order.map((v,i)=>`<div class="seq-row"><strong>${i+1}.</strong><span>${esc(v)}</span><button data-up="${i}" aria-label="Nach oben" ${i===0?'disabled':''}>↑</button><button data-down="${i}" aria-label="Nach unten" ${i===S.order.length-1?'disabled':''}>↓</button></div>`).join('')}</div><p class="hint">Sortiere mit den Pfeilen.</p>`;
    e.querySelectorAll('[data-up],[data-down]').forEach(b=>b.onclick=()=>{if(S.passed)return;let i=Number(b.dataset.up??b.dataset.down),j=b.hasAttribute('data-up')?i-1:i+1;[S.order[i],S.order[j]]=[S.order[j],S.order[i]];task();});
  }else if(m[2]==='plant'||m[2]==='bacterium'){
    e.innerHTML=diagram(m[2]);
    e.querySelectorAll('[data-part]').forEach(p=>{p.setAttribute('role','button');p.setAttribute('tabindex','0');p.setAttribute('aria-label',p.dataset.part);let pick=()=>{if(S.passed)return;S.pick=p.dataset.part;check();};p.onclick=pick;p.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick();}};});
  }
}
function actions() {
  let u=U[S.unit],m=u.m[S.step],e=$('#actions');
  if(S.passed){
    e.innerHTML=`<button class="primary" id="next">${S.step===u.m.length-1?'Level abschließen':'Nächste Mission'}</button><button class="secondary" id="again">Noch mal üben</button>`;
    $('#next').onclick=()=>{if(S.step<u.m.length-1)open(S.unit,S.step+1);else{S.unit=null;render();scrollTo({top:0,behavior:'smooth'});}};
    $('#again').onclick=()=>{S.passed=false;S.pick=null;S.order=null;setPhase('concept');};
  }else{
    e.innerHTML=`<button class="primary" id="check" ${(m[2]==='plant'||m[2]==='bacterium')||(m[2]!=='order'&&(S.pick===null||S.pick===''))?'disabled':''}>Antwort prüfen</button><button class="secondary" id="skip">Später machen</button>`;
    $('#check').onclick=check;
    $('#skip').onclick=()=>{if(S.step<u.m.length-1)open(S.unit,S.step+1);else{S.unit=null;render();}};
  }
}
function check() {
  let u=U[S.unit],m=u.m[S.step],id=k(u,S.step),guide=G[S.unit][S.step];
  if(S.passed || (m[2] !== 'order' && (S.pick === null || S.pick === ''))) return;
  let ok=isChoice(m)?S.pick===m[3]:m[2]==='input'?String(S.pick||'').replace(/[^a-z]/gi,'').toUpperCase()===m[3]:m[2]==='order'?JSON.stringify(S.order)===JSON.stringify(m[3]):S.pick===m[3];
  if(ok){
    S.passed=true;
    const newWin=!S.done[id];
    if(newWin){S.done[id]=true;S.xp+=10;save();}
    $('#feedback').innerHTML=`<div class="feedback good"><strong>✅ Genau! ${newWin?'+10 XP':''}</strong>${esc(m[4])}</div>`;
    if(isChoice(m))$('#task').querySelector(`[data-pick="${m[3]}"]`).classList.add('correct');
    actions();
  }else{
    S.wrong[id]=(S.wrong[id]||0)+1;save();
    let deep=S.wrong[id]>1;
    $('#feedback').innerHTML=`<div class="feedback bad"><strong>Du bist dran geblieben. Schau auf diesen Hinweis:</strong>${esc(deep?m[4]:guide[2])}</div>`;
    if(isChoice(m))$('#task').querySelector(`[data-pick="${S.pick}"]`)?.classList.add('wrong');
    S.pick=null;
    task(); actions();
  }
  chrome();
}
render();

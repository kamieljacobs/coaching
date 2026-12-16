/* Reflecteren · alle reflectieformulieren op één plek.
   Dit is de enige plek waar de vragen staan. Twee sites gebruiken dit bestand:
   - de Reflectiekast op de coachsite (papier en coachkaarten);
   - de leerlingsite kamieljacobs/reflecteren-agora laadt het rechtstreeks van
     https://kamieljacobs.github.io/coaching/reflectiekast/reflecties.js (invullen en downloaden).
   Na een wijziging maakt GitHub de PDF's vanzelf opnieuw (.github/workflows/pdfs.yml, tools/maak-pdfs.py).
   Let op: de leerlingsite gebruikt ook de vorm van de gegevens. Hernoem of verwijder geen velden zonder daar te kijken.
   Een blok met alleen:'web' staat alleen op de site, alleen:'papier' alleen op papier.
   goal:1 markeert de koers (bij een start-blok: goal:2 = de tweede zin).
   rh, w, h en cols zijn opmaak voor papier; de site negeert ze. n is het aantal regels. */

const ARMEN=[["Nieuwsgierigheid","Ik werk aan dingen die ik echt wil weten."],["Eigen koers","Ik kies zelf en sta achter wat ik doe."],["Groei","Ik merk dat ik beter word."],["Verbinding","Ik hoor erbij en doe ertoe in de groep."],["Energie","Ik heb zin in school."],["Lef","Ik durf iets nieuws te proberen."]];
const ARMICON=['nieuwsgierigheid','eigenkoers','groei','verbinding','energie','lef'];
const SCH="1 = helemaal niet · 5 = helemaal wel";
const KOMPASHINT="Zo gaat het nu met mij. Zet op elke arm een stip en verbind de stippen tot jouw vorm.";
const KOMPASUITLEG='Het kompas laat zien hoe het nu met je gaat, op zes punten. Geef elk punt een cijfer van 1 (bijna niet) tot 5 (helemaal). Hoe verder een stip naar buiten staat, hoe sterker dat punt nu voor je is. Samen maken de stippen jouw vorm. Die vorm verandert door het jaar: zo zie je waar je groeit en waar je nog aandacht aan wilt geven.';
const NIV=['','Start','Verdieping','Expert'];
const NIVKIES=['','je kort en overzichtelijk wilt werken: kiezen, cijfers geven en zinnen afmaken.','je graag wat schrijft en je antwoorden met voorbeelden uitlegt.','je graag dieper nadenkt en zelf verbanden zoekt.'];
const NIVKORT=['','Kiezen, cijfers geven en zinnen afmaken.','Cijfers met een voorbeeld en open vragen met hulpvragen.','Dieper nadenken, verbanden leggen en een eigen plan maken.'];
const FNIVUIT=['','Veel steun: kiezen, cijfers geven en zinnen afmaken. Weinig schrijven.','Cijfers met een voorbeeld, open vragen met hulpvragen, oorzaak en gevolg.','Cijfers als anker, patronen zien, verbanden leggen en een eigen plan maken.'];
const WAAROM=["Het moet van een ander","Anders voel ik me schuldig","Ik vind het belangrijk","Het past bij wie ik ben","Ik vind het gewoon leuk"];
const LEER=["Ik maak een planning en houd me eraan.","Ik begin op tijd.","Ik weet welke manier van leren bij een taak past.","Ik vraag hulp als ik vastloop.","Ik controleer mijn werk voordat ik het inlever."];
const SAMEN=["Ik luister naar de ideeën van anderen.","Ik doe mijn deel van het werk.","Ik geef eerlijke en vriendelijke feedback.","Ik kan feedback aannemen.","Anderen kunnen op mij rekenen."];

/* ---------- Mijn kompas: de vaste kern ---------- */
const KERN={id:'kern',n:"Mijn kompas",k:"#6b7280",kort:"de vaste kern",titel:'Mijn kompas',doel:"De vaste kern: terugblik, challenges, trots, motivatie, leren en samen in het kort, dan het kompas met zes armen en de eigen koers. Het kompas is op alle niveaus gelijk, zodat je het hele jaar kunt vergelijken.",
 sub:"De vaste kern die elke leerling bij elk reflectiemoment invult: in het kort terugblik, challenges, trots, motivatie, leren en samen, daarna het kompas met zes armen en de eigen koers. Omdat het kompas elke keer gelijk is, zie je de vorm door het jaar veranderen. Met de keuzekaart en het jaaroverzicht.",
 wanneer:"Bij elk reflectiemoment, 3 of 4 keer per jaar, kort voor een coachgesprek. De eerste keer is het een nulmeting.",
 hoe:"Eerst de kern (ongeveer 5 minuten), daarna een thema naar keuze (10 tot 15 minuten). De leerling neemt beide mee naar het coachgesprek.",
 tip:"Laat de leerling na elk moment de vorm in het jaaroverzicht tekenen, elke keer in een andere kleur. Vraag dan: welke arm groeit, welke krimpt, en wat zegt dat?",
 niv:{
 1:[
  {"t":"intro","x":"Dit deel vul je *elke keer* in. Zo zie je hoe jij verandert door het jaar.","alleen":"web"},
  {"t":"start","s":["[i:terugblik] *Terugblik:* als deze periode een titel had, dan was het…"],"n":1,"id":"titel"},
  {"t":"gevoel","q":"[i:gevoel] Hoe voelde ik me deze periode?","why":"Dat kwam doordat…"},
  {"t":"two","c":[{"t":"start","s":["[i:challenge] *Challenges:* hier werkte ik aan…","[i:trots] *Trots:* hier ben ik trots op…","[i:motivatie] *Motivatie:* dit gaf me energie…"],"n":1},{"t":"start","s":["[i:leren] *Leren:* dit heb ik geleerd…","[i:samen] *Samen:* iemand die mij hielp, of die ik hielp…"],"n":1}]},
  {"t":"kompas","q":"Mijn kompas","hint":"Zo gaat het nu met mij. Zet op elke arm een stip en verbind de stippen tot jouw vorm.","id":"kompas"},
  {"t":"vorig","alleen":"web"},
  {"t":"start","goal":2,"s":["[i:koers] *Koers:* waar ik vorige keer heen wilde, en waar ik nu ben…","Hier wil ik nu heen, en mijn eerste stap is…"],"n":1},
  {"t":"open","q":"[i:coach] Wat wil ik dat mijn coach weet?","n":1}],
 2:[
  {"t":"intro","x":"Dit deel vul je *elke keer* in. Zo zie je hoe jij verandert door het jaar.","alleen":"web"},
  {"t":"two","c":[{"t":"open","q":"*Terugblik:* mijn periode in één zin","n":1,"id":"titel"},{"t":"open","q":"*Challenges:* welke deed er het meest toe?","n":1}]},
  {"t":"two","c":[{"t":"open","q":"*Trots:* waar ben ik trots op, en wat deed ik zelf?","n":1},{"t":"open","q":"*Motivatie:* wat gaf en kostte energie?","n":1}]},
  {"t":"two","c":[{"t":"open","q":"*Leren:* wat leerde ik, en wat werkte?","n":1},{"t":"open","q":"*Samen:* voor wie deed ik ertoe, en wie voor mij?","n":1}]},
  {"t":"kompas","q":"Mijn kompas","hint":"Zo gaat het nu met mij. Zet op elke arm een stip en verbind de stippen tot jouw vorm.","id":"kompas"},
  {"t":"vorig","alleen":"web"},
  {"t":"open","q":"*Koers:* waar wilde ik vorige keer heen, waar ben ik uitgekomen, en hoe kwam dat?","n":1},
  {"t":"two","c":[{"t":"open","q":"Hier wil ik nu heen","hint":"En hoe weet ik dat ik er ben?","n":1,"goal":1},{"t":"open","q":"Wat of wie heb ik nodig?","n":1}]},
  {"t":"open","q":"Wat wil ik dat mijn coach weet?","n":1}],
 3:[
  {"t":"intro","x":"Dit deel vul je *elke keer* in. Het kompas is je anker; leg je vorm daarna naast die van de vorige keer.","alleen":"web"},
  {"t":"two","c":[{"t":"open","q":"*Terugblik:* mijn periode in één zin","n":1,"id":"titel"},{"t":"open","q":"*Challenges:* welke deed er het meest toe, en wat zegt dat?","n":1}]},
  {"t":"two","c":[{"t":"open","q":"*Trots:* wat maakte dat mogelijk?","n":1},{"t":"open","q":"*Motivatie:* wanneer wilde ik het, wanneer moest het?","n":1}]},
  {"t":"two","c":[{"t":"open","q":"*Leren:* welke aanpak werkte, en hoe weet ik dat?","n":1},{"t":"open","q":"*Samen:* waar schuurde het, en wat was mijn aandeel?","n":1}]},
  {"t":"kompas","q":"Mijn kompas","hint":"Zet op elke arm een stip en verbind ze. Vergelijk je vorm daarna met de vorige keer.","id":"kompas"},
  {"t":"vorig","alleen":"web"},
  {"t":"open","q":"*Koers:* wat is er veranderd sinds vorige keer, en wat leerde ik over hoe ik werk?","n":1},
  {"t":"two","c":[{"t":"open","q":"Hier wil ik nu heen, en mijn eerste stap","n":2,"goal":1},{"t":"open","q":"Wat kan me tegenhouden, en wat doe ik dan?","hint":"Als … dan …","n":2}]},
  {"t":"open","q":"Wat wil ik dat mijn coach weet?","n":1}]}};

/* ---------- de zeven thema's ---------- */
const THEMAS=[
{"id":"trots","titel":"Terugblik en trots","doel":"Terugkijken op de challenges van deze periode, op een hoogtepunt en op een lastig moment.","n":"Terugblik en trots","k":"#e4572e","kort":"wat ging er goed?","kiesals":"wat je deze periode bereikt hebt en waar je trots op kunt zijn.","sub":"Terugkijken op de challenges van de afgelopen periode: wat leverden ze op, waar ben je trots op en wat deed je toen het lastig was?","wanneer":"Na een periode met afgeronde challenges of een presentatie. Ook een goed eerste thema voor leerlingen die nog weinig reflecteren.","hoe":"Begin het gesprek bij de trots. Vraag daarna naar het lastige moment: wat deed de leerling, en wat zegt dat over hem of haar?","tip":"Vraag bij trots altijd: wat deed jij zelf waardoor dit lukte? Dan wordt het iets wat de leerling opnieuw kan doen.",niv:{
 1:[
  {"t":"start","s":["Deze periode werkte ik aan deze challenges:"],"n":2},
  {"t":"check","q":"Waar ben ik trots op?","hint":"Kruis aan wat past.","o":["iets wat af is","iets wat ik voor het eerst durfde","dat ik doorzette","iets wat ik voor een ander deed","iets nieuws wat ik kan","iets wat ik gemaakt heb"],"cols":2,"other":1},
  {"t":"start","s":["Ik ben het meest trots op…","Dit was lastig:","Toen deed ik…"],"n":1},
  {"t":"gevoel","q":"[i:gevoel] Hoe voelde het om dit te bereiken?","why":"Dat komt doordat…"},
  {"t":"next","x":"Dit neem ik mee naar de volgende periode"}],
 2:[
  {"t":"table","q":"Mijn challenges van deze periode","h":["Challenge","Wat leverde het op?","Tevreden (1–5)"],"w":[null,null,28],"r":3,"rh":12},
  {"t":"open","q":"Mijn hoogtepunt, en waarom juist dit?","hint":"Wat deed ik zelf waardoor het lukte?","n":3},
  {"t":"two","c":[{"t":"open","q":"Wat was lastig?","n":3},{"t":"open","q":"Wat deed ik toen, en werkte dat?","n":3}]},
  {"t":"open","q":"Wat heb ik deze periode over mezelf geleerd?","n":2},
  {"t":"next","x":"Dit neem ik mee naar de volgende periode"}],
 3:[
  {"t":"table","q":"Mijn challenges van deze periode","h":["Challenge","Mijn leerdoel","Wat bereikte ik?","Tevreden (1–5)"],"w":[null,null,null,26],"r":3,"rh":12},
  {"t":"open","q":"Mijn hoogtepunt: wat maakte dit mogelijk? Ik zelf, anderen of de omstandigheden?","n":3},
  {"t":"open","q":"Een lastig moment: wat gebeurde er, wat dacht ik en wat deed ik? Wat zou ik nu anders doen?","n":4},
  {"t":"open","q":"Welk patroon zie ik terug in hoe ik werk, ook bij eerdere challenges?","n":2},
  {"t":"next","x":"Dit neem ik mee naar de volgende periode"}]}},
{"id":"doelen","titel":"Doelen en groei","doel":"Het doel uit de kern uitwerken in stappen, met een plan voor wat het kan tegenhouden.","n":"Doelen en groei","k":"#5a9a3a","kort":"kleine stappen","kiesals":"hoe je een doel haalbaar maakt en stap voor stap bereikt.","sub":"Het doel uit de kern verder uitwerken: in stappen, met wat je kan tegenhouden en een plan voor als dat gebeurt (WOOP en als-dan-plannen).","wanneer":"Als het doel van de vorige keer niet gelukt is, of als een leerling een groter doel heeft, zoals een profielwerkstuk of een overgang.","hoe":"Besteed de meeste tijd aan het obstakel. Een plan voor als het tegenzit werkt beter dan alleen een mooi doel.","tip":"Vraag: wanneer en waar zet je de eerste stap precies? Hoe concreter, hoe groter de kans dat het gebeurt.",niv:{
 1:[
  {"t":"start","s":["Ik wil beter worden in…"],"n":1},
  {"t":"svg","q":"Mijn trap naar het doel","hint":"Schrijf op elke trede een kleine stap.","f":"stairs","n":4,"h":78},
  {"t":"start","s":["Wat mij kan tegenhouden:","Als dat gebeurt, dan doe ik…"],"n":1},
  {"t":"gevoel","q":"[i:gevoel] Hoe voel ik me bij mijn doel?","why":"Dat komt doordat…"},
  {"t":"scale","q":"Hoe zeker ben ik dat het lukt?","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik denk dat mijn doel lukt."],"rh":9},
  {"t":"next","x":"Mijn eerste stap, en wanneer ik die zet"}],
 2:[
  {"t":"table","q":"Mijn doel (WOOP)","h":["","Ingevuld"],"w":[44,null],"rows":["*Wens:* wat wil ik bereiken?","*Uitkomst:* wat levert het op?","*Obstakel:* wat in mij kan het tegenhouden?","*Plan:* als … dan doe ik …"],"rh":13},
  {"t":"svg","q":"Mijn trap naar het doel","hint":"Schrijf op elke trede een kleine stap.","f":"stairs","n":4,"h":72},
  {"t":"open","q":"Hoe weet ik dat het gelukt is?","n":2},
  {"t":"next","x":"Mijn eerste stap, en wanneer en waar ik die zet"}],
 3:[
  {"t":"open","q":"Welk doel is nu het belangrijkst, en waarom juist nu?","n":2},
  {"t":"table","q":"Mijn doel (WOOP)","h":["","Ingevuld"],"w":[44,null],"rows":["*Wens:* wat wil ik bereiken?","*Uitkomst:* wat levert het op?","*Obstakel:* wat in mij kan het tegenhouden?","*Plan:* als … dan doe ik …"],"rh":12},
  {"t":"table","q":"Meer als-dan-plannen","h":["Als dit gebeurt…","…dan doe ik dit"],"r":3,"rh":10},
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Dit doel is belangrijk voor mij.","Ik denk dat het lukt."],"why":70,"whyhead":"Waarom dit cijfer?","rh":9},
  {"t":"open","q":"Wanneer kijk ik tussendoor of ik op koers lig, en met wie?","n":1},
  {"t":"next","x":"Mijn eerste stap, en wanneer en waar ik die zet"}]}},
{"id":"motivatie","titel":"Motivatie en energie","doel":"Wat energie geeft en kost, waarom de leerling doet wat hij of zij doet, en wanneer er flow was.","n":"Motivatie en energie","k":"#2f6db5","kort":"wat geeft en kost energie?","kiesals":"wat je energie geeft en wat jou drijft.","sub":"Wat geeft energie en wat kost energie, waarom doe je wat je doet (van moeten naar willen) en wanneer vergat je de tijd? Gebaseerd op de zelfdeterminatietheorie.","wanneer":"Als de arm Energie of Eigen koers op het kompas laag is, of als de leerling uitstelt.","hoe":"Kijk samen welke van de drie basisbehoeften (achter staan, beter worden, ertoe doen) het minst gevoed wordt. Daar zit de ingang.","tip":"\"Geen zin\" is zelden luiheid. Vraag naar wat er wel energie geeft: daar zit vaak een aanknopingspunt voor schoolwerk.",niv:{
 1:[
  {"t":"two","c":[{"t":"open","q":"Dit geeft mij energie","hint":"Mensen, plekken, vakken, dingen die ik doe.","n":4},{"t":"open","q":"Dit kost mij energie","n":4}]},
  {"t":"check","q":"Waarom doe ik mijn schoolwerk meestal?","hint":"Kruis aan wat past.","o":["omdat het moet","om gedoe te voorkomen","omdat ik het belangrijk vind","omdat ik het leuk vind"],"cols":2},
  {"t":"gevoel","q":"[i:gevoel] Hoe voel ik me meestal op school?","why":"Dat komt doordat…"},
  {"t":"start","s":["Ik vergat de tijd toen ik…"],"n":1},
  {"t":"next","x":"Iets kleins dat mij meer energie kan geven"}],
 2:[
  {"t":"table","h":["Dit geeft mij energie","Dit kost mij energie"],"r":4,"rh":10},
  {"t":"svg","q":"Waarom werk ik aan mijn challenge?","hint":"Kies de plek die het best past.","f":"continuum","s":["Het moet van een ander","Anders voel ik me schuldig","Ik vind het belangrijk","Het past bij wie ik ben","Ik vind het gewoon leuk"],"a":"moeten","b":"willen","h":40},
  {"t":"open","q":"Wanneer vergat ik de tijd? Wat deed ik, waar en met wie?","n":3},
  {"t":"open","q":"Wat zegt dat over wat mij motiveert?","n":2},
  {"t":"next","x":"Iets kleins dat mij meer energie kan geven"}],
 3:[
  {"t":"table","q":"Energie deze periode","hint":"+ of − bij energie, en welke behoefte speelt mee?","h":["Wat ik deed","Energie (+ / −)","Achter staan, beter worden of ertoe doen?"],"w":[null,26,null],"r":4,"rh":11},
  {"t":"svg","q":"Waarom doe ik wat ik doe?","hint":"Kies een plek voor je challenge (C) én voor een vak dat je lastig vindt (V).","f":"continuum","s":["Het moet van een ander","Anders voel ik me schuldig","Ik vind het belangrijk","Het past bij wie ik ben","Ik vind het gewoon leuk"],"a":"moeten","b":"willen","h":40,"m":["Mijn challenge","Een lastig vak"]},
  {"t":"open","q":"Welke van de drie (achter staan, beter worden, ertoe doen) staat nu het laagst? Wat zou helpen?","n":3},
  {"t":"next","x":"Wat ik ga veranderen, en hoe ik merk of het werkt"}]}},
{"id":"leren","titel":"Hoe ik leer","doel":"Plannen, leerstrategieën, uitstellen en hulp vragen: wat werkte en wat probeer je bewust anders?","n":"Hoe ik leer","k":"#17a398","kort":"plannen en leren leren","kiesals":"hoe jij plant en leert, en wat daarvan echt werkt.","sub":"Hoe plande de leerling, welke leerstrategieën werkten, wanneer stelde hij of zij uit en wanneer werd er hulp gevraagd?","wanneer":"Rond toetsweken, bij achterstand in de planning of als een leerling veel tijd kwijt is zonder dat het iets oplevert.","hoe":"Laat de leerling één aanpak kiezen om bewust uit te proberen tot het volgende moment. Bespreek dan of het werkte.","tip":"Vraag naar bewijs: welk werk laat zien dat deze aanpak werkte? Dat voorkomt dat het bij goede voornemens blijft.",niv:{
 1:[
  {"t":"check","q":"Zo plande ik mijn werk","hint":"Kruis aan.","o":["in LEO","in een agenda of app","op papier","in mijn hoofd","samen met mijn coach","niet echt"],"cols":3},
  {"t":"check","q":"Dit hielp mij om te leren","o":["samenvatten","het aan iemand uitleggen","oefenen en vragen maken","een schema of tekening","filmpjes","mezelf overhoren"],"cols":3,"other":1},
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik maak een planning en houd me eraan.","Ik begin op tijd.","Ik weet welke manier van leren bij een taak past.","Ik vraag hulp als ik vastloop.","Ik controleer mijn werk voordat ik het inlever."],"rh":8.6},
  {"t":"gevoel","q":"[i:gevoel] Hoe voel ik me bij leren en plannen?","why":"Dat komt doordat…"},
  {"t":"start","s":["Ik vroeg hulp toen…","Volgende keer probeer ik…"],"n":1},
  {"t":"next","x":"Dit ga ik deze periode anders doen"}],
 2:[
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik maak een planning en houd me eraan.","Ik begin op tijd.","Ik weet welke manier van leren bij een taak past.","Ik vraag hulp als ik vastloop.","Ik controleer mijn werk voordat ik het inlever."],"why":66,"whyhead":"Voorbeeld","rh":9},
  {"t":"open","q":"Welke manier van leren werkte deze periode het best? Waarom?","n":3},
  {"t":"open","q":"Waar stelde ik iets uit, en wat zat daarachter?","n":3},
  {"t":"next","x":"Dit ga ik deze periode anders doen"}],
 3:[
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik maak een planning en houd me eraan.","Ik begin op tijd.","Ik weet welke manier van leren bij een taak past.","Ik vraag hulp als ik vastloop.","Ik controleer mijn werk voordat ik het inlever."],"why":70,"whyhead":"Verschil met vorige keer en waarom","rh":9},
  {"t":"table","q":"Een paar taken van deze periode","h":["Taak","Hoe pakte ik het aan?","Werkte het? Bewijs?"],"r":3,"rh":13},
  {"t":"open","q":"Waar stelde ik uit, en wat zat daarachter? Zie ik een patroon?","n":2},
  {"t":"next","x":"Welke aanpak probeer ik bewust uit, en hoe meet ik of het werkt?","n":2}]}},
{"id":"samen","titel":"Samen","doel":"Samenwerken, feedback geven en krijgen, en voor wie je ertoe deed.","n":"Samen","k":"#d6457e","kort":"samenwerken en ertoe doen","kiesals":"hoe je samenwerkt en wat je voor anderen betekent, en zij voor jou.","sub":"Samenwerken, feedback krijgen en geven, en voor wie je ertoe deed (en wie voor jou).","wanneer":"Na een groepschallenge, als er iets schuurde in de groep of als de arm Verbinding op het kompas laag is.","hoe":"Begin bij wat goed ging in het samenwerken. Vraag bij een botsing naar het eigen aandeel, niet naar de schuld van de ander.","tip":"Ertoe doen gaat twee kanten op. Vraag ook voor wie de leerling iets betekende: dat zien leerlingen zelf vaak niet.",niv:{
 1:[
  {"t":"start","s":["Ik werkte samen met … aan …"],"n":1},
  {"t":"check","q":"Mijn rol in de groep was vaak","o":["bedenker","uitvoerder","planner","leider","controleur","verbinder"],"cols":3,"other":1},
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik luister naar de ideeën van anderen.","Ik doe mijn deel van het werk.","Ik geef eerlijke en vriendelijke feedback.","Ik kan feedback aannemen.","Anderen kunnen op mij rekenen."],"rh":8.6},
  {"t":"gevoel","q":"[i:gevoel] Hoe voelde het samenwerken?","why":"Dat komt doordat…"},
  {"t":"start","s":["Feedback die ik kreeg:","Iemand die ik deze periode hielp:"],"n":1},
  {"t":"next","x":"Dit wil ik in samenwerken beter doen"}],
 2:[
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik luister naar de ideeën van anderen.","Ik doe mijn deel van het werk.","Ik geef eerlijke en vriendelijke feedback.","Ik kan feedback aannemen.","Anderen kunnen op mij rekenen."],"why":66,"whyhead":"Voorbeeld","rh":9},
  {"t":"table","q":"Feedback die ik kreeg","h":["Feedback","Van wie?","Wat deed ik ermee?"],"w":[null,34,null],"r":2,"rh":13},
  {"t":"open","q":"Voor wie deed ik ertoe deze periode? En wie deed ertoe voor mij?","n":3},
  {"t":"next","x":"Dit wil ik in samenwerken beter doen"}],
 3:[
  {"t":"scale","hint":"1 = helemaal niet · 5 = helemaal wel","head":"","i":["Ik luister naar de ideeën van anderen.","Ik doe mijn deel van het werk.","Ik geef eerlijke en vriendelijke feedback.","Ik kan feedback aannemen.","Anderen kunnen op mij rekenen."],"why":70,"whyhead":"Verschil met vorige keer en waarom","rh":9},
  {"t":"open","q":"Een moment waarop samenwerken schuurde: wat gebeurde er, en wat was mijn eigen aandeel?","n":3},
  {"t":"table","q":"Feedback die ik kreeg en gaf","h":["Feedback","Wat deed ik ermee?","Wat was het effect?"],"r":2,"rh":13},
  {"t":"open","q":"Voor wie deed ik ertoe deze periode? En wie deed ertoe voor mij?","n":2},
  {"t":"next","x":"Dit wil ik in samenwerken beter doen"}]}},
{"id":"richting","titel":"Richting","doel":"Nieuwsgierigheid, vakken en onderwerpen die trekken, en wat de leerling volgend jaar of later wil.","n":"Richting","k":"#8c5fb8","kort":"nieuwsgierigheid en toekomst","kiesals":"waar je nieuwsgierig naar bent en wat je later wilt.","sub":"Waar zit de nieuwsgierigheid, welke vakken en onderwerpen trekken, en wat wil de leerling volgend jaar of later?","wanneer":"Rond profielkeuze, voor een stage, aan het eind van het jaar of als een leerling niet weet welke challenge te kiezen.","hoe":"Zoek naar wat terugkomt: in challenges, hobby's en vragen. Een patroon zegt meer dan één losse interesse.","tip":"Laat de leerling één kleine verkenning afspreken, zoals een interview of een meeloopdag, in plaats van meteen een keuze te maken.",niv:{
 1:[
  {"t":"words","q":"Waar word ik nieuwsgierig van?","hint":"Omcirkel er een paar, of schrijf er zelf bij.","w":["dieren en natuur","het lichaam","techniek","computers en AI","bouwen en maken","geschiedenis","talen","kunst en ontwerp","muziek","sport en bewegen","mensen helpen","geld en ondernemen","het heelal","wat mensen denken","eten en koken","de wereld en reizen","recht en eerlijkheid","verhalen en schrijven"]},
  {"t":"start","s":["Een vak of onderwerp dat mij trekt:","Volgend jaar wil ik…"],"n":1},
  {"t":"gevoel","q":"[i:gevoel] Hoe voel ik me als ik aan later denk?","why":"Dat komt doordat…"},
  {"t":"check","q":"Wat wil ik nog uitzoeken?","o":["mijn profiel","een stage","een beroep","een opleiding","een hobby"],"cols":3,"other":1},
  {"t":"next","x":"Hoe zoek ik dit uit? Bijvoorbeeld iemand vragen, een open dag of meelopen."}],
 2:[
  {"t":"svg","q":"Vul de cirkels in. Wat valt in de overlap?","f":"venn","l":["Wat ik leuk vind","Waar ik goed in ben","Wat ik belangrijk vind"],"mid":"overlap","h":96},
  {"t":"table","h":["Wat trekt mij?","Waarom?","Hoe kom ik er meer over te weten?"],"r":3,"rh":13},
  {"t":"next","x":"Welke stap zet ik deze periode?"}],
 3:[
  {"t":"open","q":"Waar dacht ik deze periode het meest over na, ook buiten school?","n":2},
  {"t":"table","q":"Mogelijke richtingen","h":["Richting","Wat trekt mij aan?","Waar twijfel ik over?","Hoe verken ik het?"],"r":3,"rh":18},
  {"t":"open","q":"Wat zeggen mijn challenges van dit jaar over wat ik belangrijk vind?","n":3},
  {"t":"next","x":"Welke stap zet ik deze periode?"}]}},
{"id":"vrij","titel":"Vrije vorm","doel":"Terugkijken in een eigen vorm: weerbericht, tijdlijn of metafoor, of een brief aan jezelf.","n":"Vrije vorm","k":"#f2b134","kort":"tekenen, tijdlijn of brief","kiesals":"hoe je periode voelde, op je eigen manier: met een tekening, tijdlijn of brief.","sub":"Terugkijken in een eigen vorm: een weerbericht, een tijdlijn, een metafoor of een brief aan jezelf over een jaar.","wanneer":"Voor leerlingen die vastlopen op vragenlijsten, voor creatieve leerlingen, of als afwisseling aan het eind van het jaar.","hoe":"Laat de leerling eerst vertellen wat er op het blad staat, voordat je zelf iets zegt. De uitleg is belangrijker dan de tekening.","tip":"Bewaar de brief aan jezelf en geef hem bij het laatste reflectiemoment van het jaar terug.",niv:{
 1:[
  {"t":"intro","x":"Maak een *weerbericht* van je afgelopen periode. Teken het weer: zon, wolken, regen, storm of een regenboog. Je mag ook meerdere soorten weer tekenen."},
  {"t":"draw","weer":1},
  {"t":"start","s":["Het weer was zo, omdat…","Voor de komende periode voorspel ik…"],"n":1}],
 2:[
  {"t":"check","q":"Kies een vorm","o":["een tijdlijn met hoogte- en dieptepunten","mijn periode als een reis of landschap","een stripje van een belangrijk moment","mijn periode als een liedje, film of spel"],"cols":2,"other":1},
  {"t":"draw"},
  {"t":"open","q":"Leg uit wat je gemaakt hebt","hint":"Liever schrijven dan tekenen? Dat mag ook hier.","n":3},
  {"t":"open","q":"Wat wil ik dat iemand anders hieraan ziet?","n":2},
  {"t":"next","x":"Wat neem ik mee naar de volgende periode?"}],
 3:[
  {"t":"intro","x":"Schrijf een *brief aan jezelf* die je over een jaar terugkrijgt. Wat gebeurde er deze periode, wat heb je geleerd, en wat hoop je dat er dan anders is?"},
  {"t":"lines","grow":1,"n":14},
  {"t":"open","q":"Welke vraag moet ik mezelf over een jaar stellen?","n":1}]}}];

/* ---------- halfjaarreflectie en oudergesprek ---------- */
const HALFJAAR={"id":"half","n":"Halfjaarreflectie","k":"#0e7490","kort":"na de tussenpresentatie","kiesals":null,"sub":"Twee keer per jaar, na de tussenpresentatie met de marktkraam: alle feedback verzamelen, terugkijken op het halfjaar, begrijpen wat de leerling heeft geleerd en vooruitkijken naar het coachgesprek.","wanneer":"Na de tussenpresentatie, met de feedbackformulieren van de marktkraam erbij, en voor het coachgesprek.","hoe":"Geef er echt tijd voor, bijvoorbeeld een heel blok. De leerling neemt de reflectie én alle feedback mee naar het coachgesprek.","tip":"Begin het gesprek bij vraag 1: wat valt op in alle feedback samen? Een patroon dat meerdere bezoekers zagen, raakt meer dan één losse tip.","keren":["Eerste halfjaar","Tweede halfjaar"],"web":{"n":"Halfjaarreflectie","sub":"Na je tussenpresentatie: alle feedback van je marktkraam verzamelen, terugkijken op je halfjaar en vooruitkijken naar je coachgesprek."},paginas:[
{"id":"half1","titel":"Halfjaarreflectie · deel 1","doel":"Feedback van de marktkraam verzamelen en terugkijken op het halfjaar.","f":["Naam","Datum","Halfjaar:  1  ·  2"],b:[
   {"t":"intro","x":"Neem hier echt de tijd voor. Je hebt een halfjaar vol ervaringen achter de rug. Het gaat niet om snelle of perfecte antwoorden, maar om eerlijk terugkijken. Denk aan concrete momenten en leg uit waarom iets voor jou belangrijk is."},
   {"t":"kop","x":"1 · Eerst: alle feedback verzamelen"},
   {"t":"table","q":"Pak alle feedbackformulieren van je marktkraam erbij.","hint":"Schrijf *alle* tops, tips en kwaliteiten over. Noteer bij elke kwaliteit wanneer de bezoeker die zag. Meer feedback? Ga verder op een apart blad.","h":["Tops: wat ging goed?","Tips: probeer dit eens","Kwaliteit, en wanneer gezien?"],"r":5,"rh":11,"add":1},
   {"t":"open","q":"1. Wat valt je op als je alle feedback naast elkaar ziet?","hint":"Zie je iets dat vaker terugkomt, je verrast of dat je niet herkent?","n":2},
   {"t":"kop","x":"2 · Terugkijken op mijn afgelopen halfjaar"},
   {"t":"open","q":"2. Waar heb je aan gewerkt en wat was voor jou het belangrijkst?","hint":"Noem een challenge of ervaring en vertel waarom die belangrijk was.","n":2},
   {"t":"open","q":"3. Waar ben je trots op en wat heb je daardoor geleerd?","hint":"Beschrijf iets concreets dat je nu beter kunt, weet of durft.","n":2},
   {"t":"open","q":"4. Wat was moeilijk? Hoe heb je dat aangepakt en wat zou je nu anders doen?","n":2}]},
{"id":"half2","titel":"Halfjaarreflectie · deel 2","doel":"De tussenpresentatie, wat dit zegt over de ontwikkeling, en vooruitkijken naar het coachgesprek.","f":["Naam","Datum"],b:[
   {"t":"kop","x":"3 · Mijn tussenpresentatie en de feedback"},
   {"t":"open","q":"5. Welk gesprek of welke vraag bij je marktkraam is je bijgebleven? Waarom?","n":2},
   {"t":"open","q":"6. Welke top of tip raakt jou het meest?","hint":"Schrijf op waarom en wat je ermee wilt doen.","n":2},
   {"t":"open","q":"7. Welke kwaliteit zag iemand bij jou? Herken je die bij jezelf?","hint":"Noem ook een ander moment waarop je die kwaliteit liet zien.","n":2},
   {"t":"kop","x":"4 · Wat zegt dit over mijn ontwikkeling?"},
   {"t":"start","q":"8. Wat heb je het afgelopen halfjaar over jezelf ontdekt?","s":["Hoe ik leer:","Hoe ik samenwerk:","Hoe ik met tegenslagen omga:"],"n":1},
   {"t":"open","q":"9. Wat wil je vasthouden en wat wil je juist veranderen?","hint":"Gebruik daarbij je ervaringen én de feedback.","n":2},
   {"t":"kop","x":"5 · Vooruitkijken en voorbereiden op mijn coachgesprek"},
   {"t":"open","q":"10. Wat wil je het komende halfjaar ontdekken, maken of beter leren? Waarom?","n":2},
   {"t":"open","q":"11. Wat wordt je eerste concrete stap, wanneer zet je die en wie kan helpen?","n":2},
   {"t":"tip","x":"*Neem je reflectie én alle feedback mee naar je coachgesprek.* Bespreek samen: waar ben ik in gegroeid? Wat heb ik over mezelf ontdekt? Welke stap ga ik nu zetten?"}]}]};
const OUDERGESPREK={"id":"ouder","n":"Oudergesprek","k":"#a0522d","kort":"voorbereiden met leerling en ouders","kiesals":null,"sub":"Voorbereiding op het gesprek met leerling, ouders en coach: een formulier waarmee de leerling laat zien waar hij trots op is en waar hij heen wil, en een kort formulier voor ouders.","wanneer":"Een week voor het oudergesprek. Geef het ouderformulier tegelijk mee naar huis of stuur het digitaal.","hoe":"Laat de leerling het gesprek openen met de drie dingen waar hij trots op is. Vul de afspraken samen in aan het eind van het gesprek.","tip":"Leg het kompas van de leerling op tafel. Ouders zien zo in één oogopslag hoe hun kind zelf naar het halfjaar kijkt.","keren":["Gesprek 1","Gesprek 2"],"web":{"n":"Oudergesprek voorbereiden","sub":"Bereid het gesprek met je ouders en je coach voor: waar ben je trots op, hoe gaat het en waar wil je heen?"},paginas:[
{"id":"ouder1","titel":"Oudergesprek · voor de leerling (1)","doel":"De leerling bereidt het gesprek voor: waar ben ik trots op en hoe gaat het (met het kompas).","f":["Naam","Datum gesprek"],b:[
   {"t":"intro","x":"Met dit formulier bereid je het gesprek met je ouders en je coach voor. Neem het mee naar het gesprek."},
   {"t":"kop","x":"1 · Dit wil ik laten zien"},
   {"t":"table","q":"Drie dingen waar ik trots op ben","hint":"Bijvoorbeeld in LEO, een product, een foto of een presentatie.","h":["Waar ben ik trots op?","Waar is het te zien?"],"r":3,"rh":10},
   {"t":"kop","x":"2 · Hoe gaat het met mij?"},
   {"t":"laatstekompas","q":"Mijn kompas","hint":"Neem je laatste kompas mee, of zet nu op elke arm een stip en verbind ze."},
   {"t":"two","c":[{"t":"open","q":"Dit gaat goed","n":2},{"t":"open","q":"Hier loop ik tegenaan","n":2}]}]},
{"id":"ouder2","titel":"Oudergesprek · voor de leerling (2)","doel":"Vooruitkijken: waar wil ik groeien, wie kan helpen, wat wil ik zelf bespreken, en de afspraken.","f":["Naam","Datum gesprek"],b:[
   {"t":"kop","x":"3 · Vooruitkijken"},
   {"t":"open","q":"Waar wil ik de komende tijd in groeien, en wat is mijn plan?","n":2},
   {"t":"two","c":[{"t":"open","q":"Hier kunnen mijn ouders mij bij helpen","n":2},{"t":"open","q":"Hier kan mijn coach mij bij helpen","n":2}]},
   {"t":"open","q":"Dit wil ik zelf vragen of bespreken","n":1},
   {"t":"kop","x":"4 · Afspraken (tijdens het gesprek)"},
   {"t":"table","h":["Wie?","Wat?","Wanneer?"],"w":[30,null,34],"r":3,"rh":9}]}],
ouders:{"titel":"Oudergesprek · voor ouders","doel":"Een kort formulier voor ouders: wat zien zij thuis, wat willen zij bespreken.","f":["Naam van uw kind","Datum gesprek"],"web":{"n":"Voor ouders","sub":"Een kort formulier voor je ouders, om het oudergesprek samen voor te bereiden.","k":"#7c5b3a"},b:[
   {"t":"intro","x":"Fijn dat u meedenkt. Met dit formulier kunt u het gesprek met uw kind en de coach voorbereiden. Neem het mee naar het gesprek; u hoeft niet alles in te vullen."},
   {"t":"open","q":"Waar bent u trots op bij uw kind?","n":3},
   {"t":"open","q":"Wat ziet u thuis: waar heeft uw kind plezier in, en waar loopt het tegenaan?","n":3},
   {"t":"open","q":"Hoe praat uw kind thuis over school en over de challenges?","n":3},
   {"t":"open","q":"Welke vragen of zorgen wilt u bespreken?","n":3},
   {"t":"open","q":"Hoe kunt u uw kind thuis helpen, en wat heeft u daarvoor nodig?","n":3},
   {"t":"kop","x":"Afspraken (tijdens het gesprek)"},
   {"t":"table","h":["Wie?","Wat?","Wanneer?"],"w":[30,null,34],"r":3,"rh":9}]}};

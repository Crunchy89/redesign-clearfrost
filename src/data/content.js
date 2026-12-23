import { A } from './assets.js';

// Shared content: catalogue, reviews, Instagram tiles, related links, CTA bands and FAQ.
const CATS = [
  { id: 'all', label: 'Alles' },
  { id: 'standaard', label: 'Standaardmaten' },
  { id: 'merk', label: 'Jouw merk' },
  { id: 'aanvraag', label: 'Op aanvraag' },
  { id: 'volume', label: 'Volume & koeling' },
];

const CATALOG = [
  { name: 'Cubes', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsblokken van 5×5×5 tot 5×5×8 cm voor cocktails, rocks en Old Fashioned.', href: '#/ice/cubes', image: A.cubesCover, linkLabel: 'Bekijk cubes', keywords: 'cocktail rocks old fashioned whisky tumbler blokken cube' },
  { name: 'Sticks', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsstaven van 4×4×10 tot 4×4×13 cm voor highballs, Collins en longdrinks.', href: '#/ice/sticks', image: A.sticksCover, linkLabel: 'Bekijk sticks', keywords: 'highball collins longdrink gin tonic ijsstaaf' },
  { name: 'Balls', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsballen van Ø 55 mm en nieuwe vormen van Ø 60 mm voor whisky en korte drankjes.', href: '#/ice/balls', image: A.ballsCover, linkLabel: 'Bekijk balls', keywords: 'whisky bol rose diamond cylinder ijsbal' },
  { name: 'Logo', cat: 'merk', tag: 'Jouw merk', text: 'Jouw logo in kristalhelder ijs, gegraveerd of gestempeld in cubes en sticks.', href: '#/ice/logo', image: A.logoA, linkLabel: 'Bekijk logo-ijs', keywords: 'branding gravearge graveren stempelen merk' },
  { name: 'Stempels', cat: 'merk', tag: 'Jouw merk', text: 'Massief messing ijsstempel met eigen logo, 50 × 50 × 25 mm en in-house CNC-gefreesd.', href: '#/ice/stempels', image: A.stempelsCover, linkLabel: 'Bekijk stempels', keywords: 'messing stempel achter de bar logo frezen' },
  { name: 'Maatwerk', cat: 'merk', tag: 'Jouw merk', text: 'Kristalhelder ijs op maat voor cocktailglazen. Geef het smalste punt in millimeters door.', href: '#/ice/maatwerk', image: A.maatwerkCover, linkLabel: 'Bekijk maatwerk', keywords: 'glas maat configurator op maat zagen' },
  { name: 'Specials', cat: 'aanvraag', tag: 'Op aanvraag', text: 'IJsroos, golfbal, tennisbal of een object in ijs. Op aanvraag.', href: '#/ice/specials', image: A.specialsCover, linkLabel: 'Bekijk specials', keywords: 'roos object bijzondere vorm set' },
  { name: 'Sculpturen', cat: 'aanvraag', tag: 'Op aanvraag', text: 'Grote stukken kristalhelder ijs en ijssculpturen voor events, merken, openingen en presentaties.', href: '#/ice/sculpturen', image: A.sculpturenCover, linkLabel: 'Bekijk sculpturen', keywords: 'event merk installatie champagnekoeler bruiloft' },
  { name: 'Hoshizaki', cat: 'volume', tag: 'Volume', text: '20 kg Hoshizaki in tempex. Volume voor feesten, ijsbaden en drukke bars. Ophalen of leveren.', href: '#/ice/hoshizaki', image: A.hoshizakiCover, linkLabel: 'Bekijk Hoshizaki', keywords: 'tempex volume feest ijsbad horeca-ijs' },
  { name: 'Droogijs', cat: 'volume', tag: 'Koeling', text: 'Droogijs voor horeca, events en koeling. Verkrijgbaar per 5 of 10 kg in EPS-kist.', href: '#/ice/droogijs', image: A.droogijsCover, linkLabel: 'Bekijk droogijs', keywords: 'co2 mist rook effect koeling eps' },
];

const REVIEWS = [
  { name: 'Edward', place: 'The Rumah, Rotterdam', image: A.rEdward, quote: 'Het ijs ziet er goed uit in het glas en de kwaliteit is constant. Precies wat we nodig hebben voor de bar.' },
  { name: 'Ismail', place: 'The Stockroom, Groningen', image: A.rIsmail, quote: 'Fijn contact en ze denken goed mee. Het ijs wordt netjes geleverd en ziet er altijd goed uit.' },
  { name: 'Sumeet', place: 'Sumventure, Utrecht', image: A.rSumeet, quote: 'Goede kwaliteit en een fijne service. Bestellen is makkelijk en ze leveren wat ze beloven.' },
  { name: 'Rick', place: 'Bar Break, Rotterdam', image: A.rRick, quote: 'De maten kloppen en de levering gaat altijd netjes. Als we iets nodig hebben, is het snel geregeld.' },
  { name: 'Batu', place: 'Bar.Tu Cocktails, Antwerpen', image: A.rBatu, quote: 'De kwaliteit is altijd goed en de levering verloopt soepel. We weten precies waar we aan toe zijn.' },
];

const INSTAGRAM = [
  { image: '/assets/img/instagram/logo-purple.webp', href: 'https://www.instagram.com/reel/Ddj2FXAuIEM/', alt: 'Cocktail met logo-ijs in een paars uitgelichte bar' },
  { image: '/assets/img/instagram/event.webp', href: 'https://www.instagram.com/p/DdcOd9Bjgb4/', alt: 'Rij glazen met logo-ijs op houten stronken in de buitenlucht' },
  { image: '/assets/img/instagram/logo-pizza.webp', href: 'https://www.instagram.com/p/DZPTwYZDF2m/', alt: 'New York Pizza-logo gegraveerd in een helder ijsblok' },
  { image: '/assets/img/instagram/smoky.webp', href: 'https://www.instagram.com/reel/DX6ic0dsckv/', alt: 'Rode cocktail met sinaalschil en rook in een rocksglas' },
];

const REL = {
  cubes: { title: 'Cubes', text: 'Heldere cubes voor rocks, whisky en cocktails.', href: '#/ice/cubes', image: A.cubes },
  sticks: { title: 'Sticks', text: 'Heldere sticks voor highballs en longdrinks.', href: '#/ice/sticks', image: A.sticks },
  balls: { title: 'Balls', text: 'Heldere ijsballen voor whisky en korte serves.', href: '#/ice/balls', image: A.balls },
  logo: { title: 'Logo', text: 'Logo direct gegraveerd of gestempeld in helder ijs.', href: '#/ice/logo', image: A.logo },
  specials: { title: 'Specials', text: 'Bijzondere vormen en objecten in kristalhelder ijs.', href: '#/ice/specials', image: A.specials },
  maatwerk: { title: 'Maatwerk', text: 'IJs op maat voor jouw glaswerk.', href: '#/ice/maatwerk', image: A.maatwerk },
  stempels: { title: 'Stempels', text: 'Messing ijsstempel met je eigen logo.', href: '#/ice/stempels', image: A.stempels },
  sculpturen: { title: 'Sculpturen', text: 'IJssculpturen en grote ijsobjecten voor events.', href: '#/ice/sculpturen', image: A.sculpturen },
  hoshizaki: { title: 'Hoshizaki', text: '20 kg horeca-ijs in tempex voor volume en events.', href: '#/ice/hoshizaki', image: A.hoshizaki },
  droogijs: { title: 'Droogijs', text: 'Droogijs voor koeling en bijzondere effecten.', href: '#/ice/droogijs', image: A.droogijs },
  cocktails: { title: 'Cocktails', text: 'Cocktailrecepten met het juiste heldere ijs.', href: '#/cocktails', image: A.cocktailsCard },
  samplebox: { title: 'Samplebox', text: 'Test onze maten en vormen in je eigen glas.', href: '#/samplebox', image: A.sampleboxCard },
  vragen: { title: 'Veelgestelde vragen', text: 'Antwoorden over ijs, maten, levering en maatwerk.', href: '#/vragen', image: A.vragenCard },
  logistiek: { title: 'Logistiek', text: 'Gekoelde levering in Nederland en België.', href: '#/logistiek', image: A.logistiekCard },
  proces: { title: 'Proces', text: 'Van osmose en vriezen tot zagen en verpakken.', href: '#/proces', image: A.procesCard },
  voordelen: { title: 'Voordelen', text: 'Waarom kristalhelder ijs verschil maakt in het glas.', href: '#/voordelen', image: A.voordelenCard },
  overons: { title: 'Over ons', text: 'Maak kennis met Clearfrost en ons atelier.', href: '#/over-ons', image: A.overOnsCard },
  assortiment: { title: 'Assortiment', text: 'Bekijk cubes, sticks, balls en maatwerk.', href: '#/ice', image: A.assortimentCard },
  bestellen: { title: 'Bestellen', text: 'Account aanvragen en zakelijk helder ijs bestellen.', href: '#/bestellen', image: A.bestellenCard },
  contact: { title: 'Contact', text: 'Bel, mail of WhatsApp met Clearfrost.', href: '#/contact', image: A.contactCard },
  account: { title: 'Account aanvragen', text: 'Vraag een zakelijk Clearfrost-account aan.', href: '#/bestellen', image: A.accountCard },
  configurator: { title: 'Configurator', text: 'Controleer welke ijsmaat in jouw glas past.', href: '#/ice/maatwerk', image: A.configuratorCard },
  aanvraagLogo: { title: 'Aanvraag', text: 'Stel logo-ijs samen en stuur je ontwerp door.', href: '#/contact', image: A.aanvraagLogo },
  aanvraagStempel: { title: 'Aanvraag', text: 'Vraag een ijsstempel met eigen logo aan.', href: '#/contact', image: A.aanvraagStempel },
};
const rel = (...keys) => ({ type: 'related', items: keys.map(k => REL[k]) });

const ctaSamplebox = {
  type: 'cta', badge: 'Exclusief voor B2B', title: 'Eerst zien, dan <em>bestellen</em>.',
  text: 'Laten we kennismaken. Met de samplebox ervaar je zelf de helderheid, afwerking en verschillende formaten van Clearfrost. Test het ijs in jullie eigen glaswerk en ontdek welke maat het beste bij de serve past. Gratis voor horeca; we reageren doorgaans binnen één werkdag.',
  actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
  image: A.samplebox, alt: 'Clearfrost samplebox',
};
const ctaContact = {
  type: 'cta', eyebrow: 'Contact', title: 'Een levering <em>plannen</em>?',
  text: 'Vertel ons waar en wanneer het ijs nodig is. We reageren doorgaans binnen één werkdag.',
  actions: [{ label: 'Contact', href: '#/contact' }, { label: '085 250 2005', href: 'tel:+31852502005', variant: 'btn-outline-light', arrow: false }],
};
const ctaAccount = {
  type: 'cta', eyebrow: 'Zakelijk bestellen', title: 'Klaar om te <em>bestellen</em>?',
  text: 'Vraag een zakelijk account aan. Na e-mailverificatie controleren en activeren we het account doorgaans binnen één werkdag.',
          actions: [{ label: 'Naar je account', href: '#/account' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
};
const ctaWhatsapp = {
  type: 'cta', eyebrow: 'Contact', title: 'Vertel ons over je <em>idee</em>.',
  text: 'WhatsApp ons of vul het contactformulier in. We zeggen vooraf of het kan, en denken graag met je mee.',
  actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: 'WhatsApp', href: 'https://wa.me/31852502005', variant: 'btn-outline-light' }],
  image: A.specialsCover, alt: 'Clearfrost specials',
};

const HOME_FAQ = [
  { q: 'Wat is het verschil met gewoon ijs?', a: '<p>Gewoon ijs uit een ijsmachine bevriest snel van buiten naar binnen. Daardoor komen lucht en mineralen vast te zitten in de kern (de witte kern). Ons ijs wordt gemaakt via directioneel vriezen. Het resultaat is kristalhelder, smaakneutraal en smelt tot drie keer langzamer.</p>' },
  { q: 'Hoe bewaar ik het ijs?', a: '<p>Bewaar het in een vriezer op −18 °C of kouder. Haal het ijs 2 tot 3 minuten van tevoren uit de vriezer. Zo voorkom je een temperatuurschok en barsten.</p>' },
  { q: 'Wat is de minimale bestelling?', a: '<p>De minimale afname is 1 doos per formaat. Voor <a href="#/ice/maatwerk">maatwerk</a> kan dit variëren.</p>' },
  { q: 'Wat is de levertijd?', a: '<p>Standaard meestal 2 tot 3 werkdagen via vriestransport. Logo 3 tot 4 werkdagen na akkoord.</p>' },
];

const FAQ_GROUPS = [
  {
    name: 'Kristalhelder ijs',
    items: [
      { q: 'Wat is kristalhelder ijs?', a: '<p>Kristalhelder ijs is volledig helder ijs, zonder de troebele delen die je vaak in gewone ijsblokjes ziet. Door het water gecontroleerd en in één richting te laten bevriezen, worden luchtbelletjes en onzuiverheden uit het heldere deel van het ijs geduwd.</p>' },
      { q: 'Waarom is helder ijs doorzichtig?', a: '<p>De witte waas in gewoon ijs ontstaat vooral door ingesloten lucht en opgeloste stoffen. Bij directioneel vriezen bevriest het water gecontroleerd in één richting, waardoor die onzuiverheden niet midden in het uiteindelijke ijsblok opgesloten blijven.</p>' },
      { q: 'Wat is het verschil tussen helder ijs en gewoon horeca-ijs?', a: '<p>Gewoon horeca-ijs wordt meestal snel gevormd en bevat vaker lucht of een witte kern. Ons ijs wordt langzaam directioneel gevroren, daarna gezaagd en gecontroleerd. Daardoor is het helder, smaakneutraal en smelt het langzamer. Meer bij de <a href="#/voordelen">voordelen</a>.</p>' },
      { q: 'Smelt kristalhelder ijs langzamer?', a: '<p>Een groot, massief ijsblok heeft relatief weinig oppervlak ten opzichte van zijn volume. Daardoor smelt het langzamer dan dezelfde hoeveelheid ijs verdeeld over veel kleine ijsblokjes, waardoor je drankje minder snel verwatert.</p>' },
      { q: 'Heeft helder ijs invloed op de smaak van een cocktail?', a: '<p>Het ijs zelf hoort geen smaak toe te voegen. Daarom gebruiken we water dat door een 8-staps omgekeerde osmose gaat, waarbij mineralen, chloor, geur en andere onzuiverheden vrijwel volledig uit het water worden verwijderd. Het resultaat: puur H₂O als basis voor ons ijs.</p>' },
      { q: 'Hoe maken jullie kristalhelder ijs?', a: '<p>We filteren het water, vriezen het directioneel tot een groot helder blok, temperen het tot de juiste temperatuur en zagen het daarna op maat. De volledige keten staat op de pagina <a href="#/proces">het proces</a>.</p>' },
      { q: 'Wat is directioneel vriezen?', a: '<p>Directioneel vriezen betekent dat water hoofdzakelijk vanuit één richting bevriest. Lucht en resterende opgeloste stoffen worden daardoor vooruitgeduwd in plaats van midden in het ijs opgesloten.</p>' },
      { q: 'Welk water gebruiken jullie?', a: '<p>We gebruiken leidingwater uit Nieuwerkerk aan den IJssel, dat door een 8-staps systeem met omgekeerde osmose wordt gezuiverd. Daarna gebruiken we dit water voor de productie van ons kristalheldere ijs.</p>' },
      { q: 'Is het ijs veilig voor consumptie?', a: '<p>Ja. We werken volgens HACCP, gebruiken gefilterd water en verpakken het ijs in voedselveilige zakken.</p>' },
    ],
  },
  {
    name: 'Maten en glazen',
    items: [
      { q: 'Welk ijsblok past het beste in een whiskyglas?', a: '<p>Voor een rocks- of whiskyglas zijn meestal een cube van 5×5×5 tot 5×5×7 cm of een ball van Ø 55 mm geschikt. De exacte keuze hangt af van de binnenmaat van het glas.</p>' },
      { q: 'Welke maat ijs gebruik je voor een Old Fashioned?', a: '<p>Een cube van 5×5×5, 5×5×6 of 5×5×7 cm werkt in veel rocks- en Old Fashioned-glazen. Een ijsbal van Ø 55 mm is een alternatief. Meet voor zekerheid het smalste punt van het glas en controleer het direct in onze <a href="#/ice/maatwerk">configurator</a>.</p>' },
      { q: 'Wat is het verschil tussen een cube, ball en stick?', a: '<p>Cubes zijn ideaal voor rocks- en tumblerglazen, <a href="#/ice/balls">balls</a> passen goed bij whisky en langere serves, en <a href="#/ice/sticks">sticks</a> zijn gemaakt voor highball- en longdrinkglazen. Welke vorm het beste past, hangt vooral af van het glas, de serve en de gewenste presentatie.</p>' },
      { q: 'Welke ijsstaaf past in een highballglas?', a: '<p>Onze sticks zijn 4×4 cm breed en verkrijgbaar van 10 tot 13 cm lang. Meet de binnenhoogte en het smalste punt van het glas en vul die maten in bij de <a href="#/ice/maatwerk">configurator</a>.</p>' },
      { q: 'Hoe kies ik de juiste ijsmaat voor mijn glas?', a: '<p>Meet de binnenmaat op het smalste punt en, bij sticks, ook de binnenhoogte. Houd enkele millimeters speling zodat het ijs gemakkelijk in en uit het glas kan. Vul de maten in bij de <a href="#/ice/maatwerk">configurator</a>; daar zie je direct welke standaardmaten passen en wanneer maatwerk logischer is.</p>' },
      { q: 'Hoe nauwkeurig zijn de maten?', a: '<p>Cubes en sticks zagen we op ongeveer ±0,5 mm. Balls hebben een tolerantie van ongeveer ±1 mm.</p>' },
    ],
  },
  {
    name: 'Bestellen en levering',
    items: [
      { q: 'Wat is de minimale bestelling?', a: '<p>De minimale afname is één doos per maat. Voor <a href="#/ice/logo">logo</a>-ijs en <a href="#/ice/maatwerk">maatwerk</a> kan een afwijkende minimale afname gelden. Bestellen kan via <a href="mailto:info@clearfrost.nl">e-mail</a>, <a href="https://wa.me/31852502005" target="_blank" rel="noopener">WhatsApp</a> of via een zakelijk <a href="#/bestellen">account</a>.</p>' },
      { q: 'Wat is de levertijd?', a: '<p>Standaardmaten zijn meestal binnen 2 tot 3 werkdagen beschikbaar via vriestransport. <a href="#/ice/logo">Logo</a> en <a href="#/ice/maatwerk">maatwerk</a> duren doorgaans 3 tot 4 werkdagen na akkoord.</p>' },
      { q: 'Waar leveren jullie?', a: '<p>We leveren gekoeld in Nederland en België. Ophalen bij Clearfrost in Nieuwerkerk aan den IJssel kan ook.</p>' },
      { q: 'Wat kost de levering?', a: '<p>De transportkosten hangen af van bestemming, ordergrootte en eventueel tijdslot. Boven een bepaald orderbedrag is vriestransport gratis. Je ziet de kosten in je zakelijke account of ontvangt ze bij je aanvraag.</p>' },
      { q: 'Kan ik het ijs ophalen?', a: '<p>Ja. Ophalen kan op afspraak bij Clearfrost in Nieuwerkerk aan den IJssel. Kies ophalen bij je bestelling of stem het vooraf met ons af.</p>' },
      { q: 'Kan ik als particulier bestellen?', a: '<p>Onze focus ligt op zakelijke klanten. Heb je als particulier een specifieke aanvraag of wil je weten wat mogelijk is? Neem gerust <a href="#/contact">contact</a> met ons op, dan kijken we met je mee.</p>' },
      { q: 'Hoe betaal ik?', a: '<p>Zakelijke klanten betalen op factuur. Bestellen kan via e-mail, WhatsApp of het zakelijke account. Alle prijzen zijn exclusief btw.</p>' },
    ],
  },
  {
    name: 'Bewaren en serveren',
    items: [
      { q: 'Hoe bewaar ik kristalhelder ijs?', a: '<p>Bewaar het ijs in de vriezer op −18 °C of kouder en houd de verpakking gesloten. Zo voorkom je dat het ijs geuren uit de vriezer opneemt en beperk je sublimatie, waarbij ijs langzaam direct overgaat in waterdamp.</p>' },
      { q: 'Waarom moet helder ijs temperen voor het serveren?', a: '<p>IJs dat rechtstreeks van −18 °C in een relatief warme drank komt, krijgt een sterke temperatuurschok. Laat het daarom ongeveer 2 tot 3 minuten temperen tot het oppervlak licht glanst.</p>' },
      { q: 'Waarom barst een ijsblok soms in het glas?', a: '<p>Een groot temperatuurverschil tussen het bevroren ijs en de drank kan spanning in het ijs veroorzaken. Kort temperen vóór het inschenken verkleint die kans.</p>' },
      { q: 'Moet ik de drank vooraf koelen?', a: '<p>Een koude cocktail of spirit geeft minder temperatuurschok en vraagt minder koelwerk van het ijs. Voor cocktails helpt goed voorkoelen dus zowel de serve als de verdunning.</p>' },
      { q: 'Hoeveel ijs heb ik nodig voor een event?', a: '<p>Reken bij cubes, sticks en balls in de basis één stuk per serve. Vermenigvuldig het verwachte aantal cocktails met het aantal serves per gast en neem wat reserve mee voor breuk of extra bestellingen.</p>' },
      { q: 'Hoe lang blijft Hoshizaki-ijs in een tempexdoos koud?', a: '<p>Een gesloten tempexdoos die uit zon en warmte blijft kan het ijs grofweg 24 tot 36 uur koud houden. Open de doos zo weinig mogelijk en zet hem zo koel mogelijk weg.</p>' },
    ],
  },
  {
    name: 'Logo en maatwerk',
    items: [
      { q: 'Kan er een logo in helder ijs?', a: '<p>Ja. We kunnen een logo graveren of stempelen in cubes en sticks. Bekijk de mogelijkheden op <a href="#/ice/logo">logo in ijs</a>.</p>' },
      { q: 'Welk bestand heb ik nodig voor een logo in ijs?', a: '<p>Een vectorbestand zoals SVG, AI, PDF of EPS werkt het best. Een eenvoudig ontwerp met voldoende lijndikte blijft in ijs het duidelijkst leesbaar.</p>' },
      { q: 'Wat is beter: een ijsstempel of gravure?', a: '<p>Een <a href="#/ice/stempels">ijsstempel</a> koop je eenmalig en gebruik je zelf achter de bar. Gravure doen wij in het atelier en is geschikt wanneer ieder stuk vooraf identiek moet worden aangeleverd.</p>' },
      { q: 'Kan een logo een kleur krijgen?', a: '<p>Bij gegraveerd ijs zijn verschillende vulkleuren mogelijk. Wit is de standaard. Voor andere kleuren gelden toeslagen en we benaderen de gewenste kleur zo nauwkeurig mogelijk.</p>' },
      { q: 'Kan ik helder ijs in een afwijkende maat laten maken?', a: '<p>Ja. Meet het smalste punt en de binnenhoogte van het glas in millimeters. Gebruik de <a href="#/ice/maatwerk">configurator</a> om eerst te controleren welke standaardmaat past en wanneer een afwijkende zaagmaat nodig is.</p>' },
      { q: 'Kan ik een logo combineren met een afwijkende ijsmaat?', a: '<p>Ja. Bepaal eerst via de <a href="#/ice/maatwerk">configurator</a> welke maat bij het glas past. Daarna beoordelen we of het logo technisch goed op dat formaat past.</p>' },
    ],
  },
];

const ICE_ITEMS = [
  { group: 'Balls', sku: 'B55', label: 'Ball Ø 55 mm', width: 55, height: 55, href: '#/ice/balls' },
  { group: 'Cubes', sku: 'C5', label: 'Cube 5×5×5', width: 50, height: 50, href: '#/ice/cubes' },
  { group: 'Cubes', sku: 'C6', label: 'Cube 5×5×6', width: 50, height: 60, href: '#/ice/cubes' },
  { group: 'Cubes', sku: 'C7', label: 'Cube 5×5×7', width: 50, height: 70, href: '#/ice/cubes' },
  { group: 'Cubes', sku: 'C8', label: 'Cube 5×5×8', width: 50, height: 80, href: '#/ice/cubes' },
  { group: 'Sticks', sku: 'S10', label: 'Stick 4×4×10', width: 40, height: 100, href: '#/ice/sticks' },
  { group: 'Sticks', sku: 'S11', label: 'Stick 4×4×11', width: 40, height: 110, href: '#/ice/sticks' },
  { group: 'Sticks', sku: 'S12', label: 'Stick 4×4×12', width: 40, height: 120, href: '#/ice/sticks' },
  { group: 'Sticks', sku: 'S13', label: 'Stick 4×4×13', width: 40, height: 130, href: '#/ice/sticks' },
];

export {
  CATS, CATALOG, REVIEWS, INSTAGRAM, REL, rel,
  ctaSamplebox, ctaContact, ctaAccount, ctaWhatsapp,
  HOME_FAQ, FAQ_GROUPS, ICE_ITEMS,
};

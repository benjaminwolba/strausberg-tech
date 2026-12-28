// Text of the home page and site chrome, in both languages.
// The full argument lives in src/pages/manifest.md and src/pages/de/manifest.md.

export type Lang = 'en' | 'de';

const en = {
  nav: { moves: 'Projects', roadmap: 'Roadmap', manifest: 'Manifest', main: 'Main', skip: 'Skip to content', contents: 'Contents', updated: 'Updated', imprint: 'Legal notice', privacy: 'Privacy', contact: 'Contact' },
  mapCredit: 'Map data ©',
  mapAlt: 'Map of Strausberg: the Straussee lake, the airfield, and the S5 railway running north through town',
  mapAirfield: 'Airfield and',
  title: 'Strausberg.tech: a plan for 2036',
  description: 'A plan to make Strausberg a place to study, build and test security hardware by 2036.',
  headline: 'The town where Europe learns to build hardware for its own security',
  lede: 'We want Strausberg to be that town by 2036. Students would test robots by the lake, startups would run small production lines, and some of the money would go into local schools and streets.',
  cta: 'Read the manifest',
  changeTitle: 'Strausberg now and in 2036',
  changeIntro: 'These are our targets, and they are ambitious. Schools, childcare, wastewater and transport would have to grow first.',
  measure: 'Measure',
  today: 'Today',
  change: [
    { label: 'Students', today: 'No university', future: '1,500' },
    { label: 'Companies', today: 'One HANGAR cohort', future: '150' },
    { label: 'Jobs', today: '8,905', future: '3,000 more' },
    { label: 'Residents', today: '28,355', future: '35,000+' },
  ],
  movesTitle: 'Seven things we want to do',
  movesIntro: 'For each one, we have picked a first step.',
  firstStep: 'First step',
  moves: [
    { name: 'WERK', what: 'A project-based university for robotics, autonomy, radio, propulsion and manufacturing.', first: 'A 6-month fellowship' },
    { name: 'The Factory', what: 'A shared factory, open 24/7, for building prototypes and small series.', first: 'One hall with machines and electronics' },
    { name: 'Test ground', what: 'A bookable range for air, ground and water systems.', first: 'Clarify flight and radio permits' },
    { name: 'Resilience institute', what: 'Wildfire drones, CBRN detection, energy and grid security.', first: 'One joint project with the CBRN regiment' },
    { name: 'Soldiers and founders', what: 'A permanent lab where soldiers try out new equipment, and help for those who want to start a company after service.', first: 'Monthly user days at the HANGAR' },
    { name: 'A better town to live in', what: 'Student housing, food, late venues and an international school.', first: 'A monthly meetup and a bar night' },
    { name: 'A share for residents', what: 'A civic fund that owns land and small company stakes and pays out to schools and clubs.', first: 'Agree the rules with residents, in public' },
  ],
  roadmapTitle: 'Roadmap to 2036',
  roadmapIntro: 'Two conditions have to be met along the way. If one isn’t, the next phase gets smaller or waits.',
  gate: 'Before we go on',
  phases: [
    { years: '2027–28', name: 'Pilot', what: 'Fellowship, first Factory hall, monthly build weekends.', target: '50 fellows, 20 companies', gate: 'Fellows stay in town and a funder signs' },
    { years: '2029–31', name: 'Build up', what: 'Degrees with a partner university, test range, resilience institute.', target: '400 students, 60 companies', gate: 'Long-term funding and support from the state' },
    { years: '2032–36', name: 'Expand', what: 'WERK as a university, series production, a new airfield quarter.', target: '1,500 students, 150 companies', gate: '' },
  ],
  groundTitle: 'What Strausberg already has',
  ground: [
    { fact: 'An airfield with a startup centre', detail: 'The DeepTech HANGAR opened in 2025 and is on its second cohort.' },
    { fact: 'Land at a sixth of Berlin’s price', detail: 'Commercial land is €70 per m², against €425 in Berlin.' },
    { fact: 'A direct S-Bahn to Berlin', detail: 'The S5 runs every 20 minutes from Strausberg Nord.' },
    { fact: 'The Army', detail: 'German Army Command and a CBRN defence regiment are based here.' },
  ],
  contactCta: 'Get in touch',
  closeTitle: 'We need a major funder by 2028',
  closeText: 'The city can help with land and permits, but it can’t afford the rest. That money would have to come from industry, the state, the federal government and a foundation. The manifest has the numbers.',
};

const de: typeof en = {
  nav: { moves: 'Vorhaben', roadmap: 'Fahrplan', manifest: 'Manifest', main: 'Hauptnavigation', skip: 'Zum Inhalt springen', contents: 'Inhalt', updated: 'Stand:', imprint: 'Impressum', privacy: 'Datenschutz', contact: 'Kontakt' },
  mapCredit: 'Kartendaten ©',
  mapAlt: 'Karte von Strausberg mit dem Straussee, dem Flugplatz und der S5, die nach Norden durch die Stadt führt',
  mapAirfield: 'Flugplatz und',
  title: 'Strausberg.tech: Ein Plan für 2036',
  description: 'Ein Plan, wie man in Strausberg bis 2036 Sicherheitstechnik studieren, bauen und testen kann.',
  headline: 'Die Stadt, in der Europa lernt, Hardware für die eigene Sicherheit zu bauen',
  lede: 'Das soll Strausberg bis 2036 werden. Studierende testen Roboter am See, Start-ups fertigen Kleinserien, und ein Teil des Geldes fließt in Schulen und Straßen vor Ort.',
  cta: 'Manifest lesen',
  changeTitle: 'Strausberg heute und 2036',
  changeIntro: 'Das sind unsere Ziele, und sie sind ehrgeizig. Schulen, Kitas, Abwasser und Verkehr müssten vorher ausgebaut werden.',
  measure: 'Kennzahl',
  today: 'Heute',
  change: [
    { label: 'Studierende', today: 'Keine Hochschule', future: '1.500' },
    { label: 'Unternehmen', today: 'Eine Kohorte im HANGAR', future: '150' },
    { label: 'Arbeitsplätze', today: '8.905', future: '+3.000' },
    { label: 'Einwohner', today: '28.355', future: '35.000+' },
  ],
  movesTitle: 'Sieben Vorhaben',
  movesIntro: 'Für jedes steht fest, womit wir anfangen würden.',
  firstStep: 'Erster Schritt',
  moves: [
    { name: 'WERK', what: 'Eine projektbasierte Hochschule für Robotik, Autonomie, Funk, Antriebe und Fertigung.', first: 'Ein sechsmonatiges Fellowship' },
    { name: 'The Factory', what: 'Eine gemeinsame Werkhalle für Prototypen und Kleinserien, rund um die Uhr offen.', first: 'Eine Halle mit Maschinen und Elektronik' },
    { name: 'Testgelände', what: 'Ein buchbares Gelände für Systeme in der Luft, am Boden und im Wasser.', first: 'Flug- und Funkgenehmigungen klären' },
    { name: 'Resilienz-Institut', what: 'Drohnen gegen Waldbrände, ABC-Detektion, Energie- und Netzsicherheit.', first: 'Ein gemeinsames Projekt mit dem ABC-Abwehrregiment' },
    { name: 'Soldaten und Gründer', what: 'Ein festes Labor, in dem Soldaten neue Technik ausprobieren, und Hilfe für alle, die nach dem Dienst gründen wollen.', first: 'Monatliche Anwendertage im HANGAR' },
    { name: 'Mehr Leben in der Stadt', what: 'Studentisches Wohnen, Gastronomie, Orte für den Abend und eine internationale Schule.', first: 'Ein monatliches Meetup und ein Kneipenabend' },
    { name: 'Beteiligung der Einwohner', what: 'Ein Bürgerfonds, dem Land und kleine Firmenanteile gehören und der Schulen und Vereine unterstützt.', first: 'Die Regeln öffentlich mit den Einwohnern festlegen' },
  ],
  roadmapTitle: 'Fahrplan bis 2036',
  roadmapIntro: 'Unterwegs müssen zwei Bedingungen erfüllt sein. Fehlt eine, fällt die nächste Phase kleiner aus oder verschiebt sich.',
  gate: 'Bevor es weitergeht',
  phases: [
    { years: '2027–28', name: 'Pilotphase', what: 'Fellowship, erste Factory-Halle, monatliche Bauwochenenden.', target: '50 Fellows, 20 Unternehmen', gate: 'Fellows bleiben in der Stadt und ein Geldgeber sagt zu' },
    { years: '2029–31', name: 'Aufbau', what: 'Studiengänge mit einer Partnerhochschule, Testgelände, Resilienz-Institut.', target: '400 Studierende, 60 Unternehmen', gate: 'Langfristige Finanzierung und Unterstützung des Landes' },
    { years: '2032–36', name: 'Ausbau', what: 'WERK als Hochschule, Serienfertigung, ein neues Quartier am Flugplatz.', target: '1.500 Studierende, 150 Unternehmen', gate: '' },
  ],
  groundTitle: 'Was Strausberg schon hat',
  ground: [
    { fact: 'Ein Flugplatz mit Gründerzentrum', detail: 'Der DeepTech HANGAR wurde 2025 eröffnet und betreut die zweite Kohorte.' },
    { fact: 'Land zu einem Sechstel des Berliner Preises', detail: 'Gewerbeland kostet 70 € pro m², in Berlin sind es 425 €.' },
    { fact: 'Mit der S-Bahn direkt nach Berlin', detail: 'Die S5 fährt alle 20 Minuten ab Strausberg Nord.' },
    { fact: 'Das Heer', detail: 'Das Kommando Heer und ein ABC-Abwehrregiment sind hier stationiert.' },
  ],
  contactCta: 'Kontakt aufnehmen',
  closeTitle: 'Bis 2028 brauchen wir einen großen Geldgeber',
  closeText: 'Die Stadt kann mit Land und Genehmigungen helfen, den Rest kann sie sich nicht leisten. Das Geld müsste von Industrie, Land, Bund und einer Stiftung kommen. Die Zahlen dazu stehen im Manifest.',
};

export const text: Record<Lang, typeof en> = { en, de };

/** Path of a page in the given language, e.g. ('de', '/manifest') -> '/de/manifest' */
export const href = (lang: Lang, path: string) => (lang === 'de' ? `/de${path}` : path);

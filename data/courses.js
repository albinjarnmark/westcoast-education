// Här ligger alla kurser som Westcoast Education har från början.
// Varje kurs är ett objekt och alla objekt ligger i en array.
// Det är samma upplägg som bilarna i Westcoast Cars.

const startCourses = [
  {
    // id används för att hitta rätt kurs på detaljsidan
    id: 1,
    title: 'JavaScript för nybörjare',
    courseNumber: 'WCE-101',
    // antal dagar som kursen håller på
    days: 5,
    // true betyder att kursen går att gå på plats i klassrummet
    isClassroom: true,
    // true betyder att kursen också går att gå på distans
    isDistance: true,
    imageUrl: 'images/javascript.svg',
    date: '2027-02-08',
    // priset är i kronor
    price: 9500,
    // populära kurser visas på startsidan
    isPopular: true,
    description: 'Lär dig grunderna i JavaScript, som variabler, funktioner, arrayer och hur man ändrar en webbsida med DOM.',
  },
  {
    id: 2,
    title: 'HTML och CSS från grunden',
    courseNumber: 'WCE-102',
    days: 3,
    isClassroom: true,
    isDistance: false,
    imageUrl: 'images/html-css.svg',
    date: '2027-01-18',
    price: 6500,
    isPopular: true,
    description: 'Bygg din första responsiva webbsida med semantisk HTML, flexbox och grid.',
  },
  {
    id: 3,
    title: 'TypeScript i praktiken',
    courseNumber: 'WCE-201',
    days: 4,
    isClassroom: false,
    isDistance: true,
    imageUrl: 'images/typescript.svg',
    date: '2027-03-01',
    price: 8900,
    isPopular: false,
    description: 'Gå vidare från JavaScript och lär dig typer, interfaces och hur TypeScript hittar fel innan du kör koden.',
  },
  {
    id: 4,
    title: 'React för webbutvecklare',
    courseNumber: 'WCE-202',
    days: 5,
    isClassroom: true,
    isDistance: true,
    imageUrl: 'images/react.svg',
    date: '2027-03-22',
    price: 11500,
    isPopular: true,
    description: 'Lär dig bygga webbappar med komponenter, props och state i React.',
  },
  {
    id: 5,
    title: 'Blockkedjor och smarta kontrakt',
    courseNumber: 'WCE-301',
    days: 4,
    isClassroom: false,
    isDistance: true,
    imageUrl: 'images/blockchain.svg',
    date: '2027-04-12',
    price: 12900,
    isPopular: false,
    description: 'En introduktion till hur blockkedjor fungerar och hur man skriver ett enkelt smart kontrakt.',
  },
  {
    id: 6,
    title: 'Agilt arbete med Scrum',
    courseNumber: 'WCE-401',
    days: 2,
    isClassroom: true,
    isDistance: true,
    imageUrl: 'images/agile.svg',
    date: '2027-02-25',
    price: 4900,
    isPopular: false,
    description: 'Lär dig planera arbetet i sprintar, skriva user stories och hålla bra standups i ett team.',
  },
];

// Den här filen sköter allt som har med localStorage att göra.
// Jag sparar kurser och bokningar i webbläsaren så att de finns kvar
// när man byter sida eller laddar om. Vi har ingen backend i den här uppgiften.

// Nycklarna som jag sparar under i localStorage.
// Jag lägger dem i variabler så att jag inte stavar fel på olika ställen.
const COURSES_KEY = 'courses';
const BOOKINGS_KEY = 'bookings';

// Hämtar en lista från localStorage.
// Finns det inget sparat än får man tillbaka en tom array.
function getFromStorage(key) {
  let items;

  if (!localStorage.getItem(key)) {
    items = [];
  } else {
    // localStorage sparar bara text, så JSON.parse gör om texten till en array igen
    items = JSON.parse(localStorage.getItem(key));
  }

  return items;
}

// Sparar en hel lista i localStorage.
// JSON.stringify gör om arrayen till text som localStorage kan spara.
function saveToStorage(items, key) {
  localStorage.setItem(key, JSON.stringify(items));
}

// Lägger till en sak sist i en lista och sparar listan igen
function addToStorage(item, key) {
  const items = getFromStorage(key);
  items.push(item);
  saveToStorage(items, key);
}

// Hämtar alla kurser.
// Första gången sidan körs finns inga kurser sparade,
// då sparar jag kurserna från data/courses.js så att admin kan lägga till fler.
function getCourses() {
  let courses = getFromStorage(COURSES_KEY);

  if (courses.length === 0) {
    courses = startCourses;
    saveToStorage(courses, COURSES_KEY);
  }

  return courses;
}

// Letar upp en kurs med ett visst id.
// find går igenom arrayen och ger tillbaka den första kursen som matchar.
function getCourseById(id) {
  const courses = getCourses();
  return courses.find((course) => course.id === id);
}

// Hämtar alla bokningar som är gjorda på en viss kurs.
// filter ger tillbaka en ny array med bara de bokningar som matchar.
function getBookingsForCourse(courseId) {
  const bookings = getFromStorage(BOOKINGS_KEY);
  return bookings.filter((booking) => booking.courseId === courseId);
}

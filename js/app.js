// JavaScript för startsidan (index.html).
// Här visar jag bara de kurser som är markerade som populära.

// Hämtar div:en där korten ska hamna
const popularCoursesContainer = document.querySelector('#popular-courses');

// initApp körs när sidan har laddats klart
function initApp() {
  const courses = getCourses();

  // filter plockar ut bara kurserna där isPopular är true
  const popularCourses = courses.filter((course) => course.isPopular);

  displayCourses(popularCourses);
}

// Går igenom kurserna en och en och lägger till ett kort för varje kurs
function displayCourses(courses) {
  courses.forEach((course) => {
    // Startsidan ligger längst upp i mappstrukturen, så rootPath är en tom text
    const card = createCourseCard(course, '');
    popularCoursesContainer.appendChild(card);
  });
}

// Väntar tills hela HTML-sidan finns innan koden körs
document.addEventListener('DOMContentLoaded', initApp);

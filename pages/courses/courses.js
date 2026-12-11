// JavaScript för sidan med alla kurser (courses.html).

// Hämtar div:en där alla kurskort ska hamna
const allCoursesContainer = document.querySelector('#all-courses');

// Körs när sidan har laddats klart
function initApp() {
  const courses = getCourses();
  displayCourses(courses);
}

// Skapar ett kort för varje kurs och lägger in det på sidan
function displayCourses(courses) {
  courses.forEach((course) => {
    // Den här sidan ligger två mappar ner, därför ../../ för att komma till roten
    const card = createCourseCard(course, '../../');
    allCoursesContainer.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', initApp);

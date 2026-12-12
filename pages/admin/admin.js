// JavaScript för admin-sidan (admin.html).
// Här kan man lägga till nya kurser och se vilka kunder som bokat varje kurs.

// Hämtar alla element från HTML som jag behöver
const courseForm = document.querySelector('#course-form');
const titleInput = document.querySelector('#course-title');
const numberInput = document.querySelector('#course-number');
const daysInput = document.querySelector('#course-days');
const priceInput = document.querySelector('#course-price');
const adminCourses = document.querySelector('#admin-courses');
const dialog = document.querySelector('dialog');

// Stänger dialogrutan när man klickar på Stäng
dialog.querySelector('#close-dialog').addEventListener('click', () => dialog.close());

function initApp() {
  displayCourses();
}

// Visar alla kurser med kunderna som har bokat dem
function displayCourses() {
  // Tömmer listan först, annars hamnar kurserna två gånger när en ny kurs sparas
  adminCourses.innerHTML = '';

  const courses = getCourses();

  courses.forEach((course) => {
    adminCourses.appendChild(createAdminCourse(course));
  });
}

// Skapar en ruta för en kurs med en lista över bokade kunder
function createAdminCourse(course) {
  const section = document.createElement('section');
  section.classList.add('admin-course');

  const title = createTextElement('h3', `${course.courseNumber} · ${course.title}`);
  const info = createTextElement('p', `${course.days} dagar · ${course.price} kr`, 'course-info');

  section.appendChild(title);
  section.appendChild(info);
  section.appendChild(createBookingList(course.id));

  return section;
}

// Skapar en lista med alla som har bokat en kurs
function createBookingList(courseId) {
  const bookings = getBookingsForCourse(courseId);

  // Om ingen har bokat visar jag en text i stället för en tom lista
  if (bookings.length === 0) {
    return createTextElement('p', 'Inga bokningar än.', 'empty-text');
  }

  const list = document.createElement('ul');

  bookings.forEach((booking) => {
    const text = `${booking.name} · ${booking.email} · ${booking.phone} · ${booking.courseType}`;
    list.appendChild(createTextElement('li', text));
  });

  return list;
}

// Körs när man klickar på Spara kurs
function handleAddCourse(e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const courseNumber = numberInput.value.trim();
  const daysText = daysInput.value.trim();
  const priceText = priceInput.value.trim();

  // Alla fält måste vara ifyllda, annars visas ett felmeddelande
  if (title === '' || courseNumber === '' || daysText === '' || priceText === '') {
    showMessage(dialog, 'Nu blev det fel!', 'Du måste fylla i alla fält för att spara kursen.');
    return;
  }

  // Fälten ger alltid text, så parseInt gör om dagar och pris till tal
  const days = parseInt(daysText);
  const price = parseInt(priceText);

  const courses = getCourses();

  // Den nya kursen får ett id som är ett högre än antalet kurser
  const newCourse = {
    id: courses.length + 1,
    title: title,
    courseNumber: courseNumber,
    days: days,
    // Admin fyller bara i det som kravspecifikationen säger,
    // resten får standardvärden tills det finns fler fält i formuläret
    isClassroom: true,
    isDistance: true,
    imageUrl: 'images/default.svg',
    date: 'Inte planerat än',
    price: price,
    isPopular: false,
    description: 'Mer information om kursen kommer snart.',
  };

  addToStorage(newCourse, COURSES_KEY);

  courseForm.reset();
  displayCourses();

  showMessage(dialog, 'Kursen är sparad!', `${title} finns nu bland alla kurser.`);
}

courseForm.addEventListener('submit', handleAddCourse);
document.addEventListener('DOMContentLoaded', initApp);

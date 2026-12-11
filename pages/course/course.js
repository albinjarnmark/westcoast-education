// JavaScript för detaljsidan för en kurs (course-details.html).
// Här visar jag all information om kursen och tar emot bokningar.

// Hämtar alla element från HTML som jag behöver
const courseDetails = document.querySelector('#course-details');
const bookingForm = document.querySelector('#booking-form');
const nameInput = document.querySelector('#customer-name');
const addressInput = document.querySelector('#customer-address');
const emailInput = document.querySelector('#customer-email');
const phoneInput = document.querySelector('#customer-phone');
const courseTypeSelect = document.querySelector('#course-type');
const dialog = document.querySelector('dialog');

// Kursen som visas på sidan. Den sätts i initApp när vi vet vilket id som finns i adressen.
let currentCourse;

// Stänger dialogrutan när man klickar på Stäng
dialog.querySelector('#close-dialog').addEventListener('click', () => dialog.close());

function initApp() {
  // Adressen ser ut så här: course-details.html?id=3
  // split delar texten vid = och [1] tar det som står efter, alltså 3.
  // parseInt gör om texten "3" till talet 3 så att det går att jämföra med kursens id.
  const courseId = parseInt(location.search.split('=')[1]);

  currentCourse = getCourseById(courseId);

  // Om någon skriver in ett id som inte finns visar jag ett meddelande i stället för en tom sida
  if (!currentCourse) {
    courseDetails.appendChild(createTextElement('h1', 'Kursen hittades inte'));
    bookingForm.classList.add('hidden');
    return;
  }

  displayCourseDetails(currentCourse);
  addCourseTypeOptions(currentCourse);
}

// Visar all information om kursen som kravspecifikationen frågar efter
function displayCourseDetails(course) {
  // Byter fliken i webbläsaren till kursens namn
  document.title = `${course.title} | Westcoast Education`;

  const image = createImage('../../' + course.imageUrl, course.title);
  const title = createTextElement('h1', course.title);
  const description = createTextElement('p', course.description);

  // En lista med kursens fakta, en rad för varje uppgift
  const factList = document.createElement('ul');
  factList.classList.add('fact-list');
  factList.appendChild(createTextElement('li', `Kursnummer: ${course.courseNumber}`));
  factList.appendChild(createTextElement('li', `Längd: ${course.days} dagar`));
  factList.appendChild(createTextElement('li', `Finns som: ${getCourseTypeText(course)}`));
  factList.appendChild(createTextElement('li', `Planerat datum: ${course.date}`));
  factList.appendChild(createTextElement('li', `Pris: ${course.price} kr`));

  courseDetails.appendChild(image);
  courseDetails.appendChild(title);
  courseDetails.appendChild(description);
  courseDetails.appendChild(factList);
}

// Lägger till valen i rullistan.
// Man ska bara kunna välja klassrum eller distans om kursen faktiskt finns så.
function addCourseTypeOptions(course) {
  if (course.isClassroom) {
    courseTypeSelect.appendChild(createOption('Klassrum'));
  }

  if (course.isDistance) {
    courseTypeSelect.appendChild(createOption('Distans'));
  }
}

// Skapar ett option-element till rullistan
function createOption(text) {
  const option = document.createElement('option');
  option.value = text;
  option.textContent = text;
  return option;
}

// Körs när man klickar på Skapa konto och boka
function handleBooking(e) {
  // Stoppar formuläret från att ladda om sidan
  e.preventDefault();

  // trim tar bort mellanslag i början och slutet, så att bara mellanslag räknas som tomt
  const name = nameInput.value.trim();
  const address = addressInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  // Alla fält måste vara ifyllda, annars visas ett felmeddelande
  if (name === '' || address === '' || email === '' || phone === '') {
    showMessage(dialog, 'Nu blev det fel!', 'Du måste fylla i alla fält för att kunna boka.');
    return;
  }

  // En bokning är ett objekt med kundens uppgifter och vilken kurs det gäller
  const booking = {
    courseId: currentCourse.id,
    name: name,
    address: address,
    email: email,
    phone: phone,
    courseType: courseTypeSelect.value,
  };

  addToStorage(booking, BOOKINGS_KEY);

  // Tömmer formuläret så att man ser att bokningen gick igenom
  bookingForm.reset();

  showMessage(dialog, 'Tack för din bokning!', `Du är nu bokad på ${currentCourse.title}.`);
}

bookingForm.addEventListener('submit', handleBooking);
document.addEventListener('DOMContentLoaded', initApp);

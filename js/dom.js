// Den här filen har funktioner som skapar HTML-element med JavaScript.
// Jag samlar dem här så att jag inte behöver skriva samma kod på flera sidor (DRY).

// Gör om true och false till en text som besökaren förstår.
// Används både på kurskorten och på detaljsidan.
function getCourseTypeText(course) {
  let text;

  if (course.isClassroom && course.isDistance) {
    text = 'Klassrum och distans';
  } else if (course.isClassroom) {
    text = 'Klassrum';
  } else {
    text = 'Distans';
  }

  return text;
}

// Skapar ett vanligt element med en text och en klass.
// Jag använder den här för rubriker och stycken så att jag slipper upprepa samma tre rader.
function createTextElement(tagName, text, className) {
  const element = document.createElement(tagName);
  element.textContent = text;

  // Alla element behöver inte en klass, så jag kollar först om det finns någon
  if (className) {
    element.classList.add(className);
  }

  return element;
}

// Skapar en bild med src och alt-text
function createImage(imageUrl, altText) {
  const image = document.createElement('img');
  image.setAttribute('src', imageUrl);
  image.setAttribute('alt', altText);
  return image;
}

// Skapar ett kort för en kurs, som visas på startsidan och på sidan med alla kurser.
// rootPath behövs för att länkar och bilder ska hamna rätt,
// eftersom sidorna ligger på olika nivåer i mappstrukturen.
function createCourseCard(course, rootPath) {
  // Hela kortet är en article eftersom varje kurs står för sig själv
  const card = document.createElement('article');
  card.classList.add('course-card');

  const image = createImage(rootPath + course.imageUrl, course.title);
  const title = createTextElement('h3', course.title);
  const info = createTextElement('p', `${course.days} dagar · ${getCourseTypeText(course)}`, 'course-info');
  const price = createTextElement('p', `${course.price} kr`, 'course-price');

  // Länken skickar med kursens id i adressen (query string),
  // så att detaljsidan vet vilken kurs den ska visa
  const link = createTextElement('a', 'Läs mer och boka', 'button');
  link.setAttribute('href', `${rootPath}pages/course/course-details.html?id=${course.id}`);

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(info);
  card.appendChild(price);
  card.appendChild(link);

  return card;
}

// Visar en ruta med ett meddelande, till exempel när ett fält är tomt.
// Det är samma dialog som vi gjorde i inköpslistan.
function showMessage(dialog, title, message) {
  dialog.querySelector('#message-title').textContent = title;
  dialog.querySelector('#message').textContent = message;
  dialog.showModal();
}

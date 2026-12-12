# Westcoast Education

Min individuella inlämning i JavaScript-kursen. Det är ett proof of concept för utbildningsföretaget Westcoast Education, byggt med vanlig HTML, CSS och Vanilla JavaScript.

## Vad man kan göra

- Se populära kurser på startsidan
- Se alla kurser och klicka in på en kurs för att läsa mer
- Boka en kurs i klassrum eller på distans genom att fylla i namn, adress, e-post och mobilnummer
- Lägga till nya kurser på admin-sidan
- Se vilka kunder som har bokat varje kurs på admin-sidan

## Hur det är byggt

- `data/courses.js` har kurserna från början som en array med objekt
- `js/storage.js` sparar kurser och bokningar i localStorage
- `js/dom.js` har funktioner som skapar HTML-element, så att jag inte upprepar samma kod på flera sidor
- Varje sida i `pages/` har en egen JavaScript-fil

Kontot och bokningen är bara simulerade, det finns ingen backend.

## Köra sidan

Öppna `index.html` i webbläsaren, till exempel med Live Server i VS Code.

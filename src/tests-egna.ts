// DINA tester. Skriv ett test för varje bugg du hittar, INNAN du rättar den. Testet ska vara rött först och grönt efter rättningen.
// Mall:
//
// import { test, testAsync, assertEqual, assertTrue } from "./testlib";
// import { laggTill } from "./korg";
// test("laggTill: id som sträng ökar samma rad", () => {
//   assertEqual(laggTill([{ id: 1, antal: 1 }], "1"), [{ id: 1, antal: 2 }]);
// });
//
// För tester som rör DOM: skapa element med document.createElement i testet.
// För localStorage: localStorage.setItem("kafe-korg", "{trasig") och kontrollera att laddaKorg() inte kraschar.

// // *** Test 1: Testet lägger till en vara med id som sträng. Funktionen känner
// //inte igen ett befintligt ID när det jämförs med ett nummer. ***

// import { test, assertEqual } from "./testlib";
// import { laggTill } from "./korg";

// test("laggTill: id som sträng ökar samma rad", () => {
//    assertEqual(laggTill([{ id: 1, antal: 1 }], "1"), [{ id: 1, antal: 2 }]);
// });

// // *** Test 2: Testar om originalkorgen behålls oförändrad.
// // Funktionen ändrar den ursprungliga arrayen. ***

// import { test, assertEqual } from "./testlib";
// import { taBort } from "./korg";

// test("taBort: originalkorgen ska vara oförändrad", () => {
//    const korg = [
//       { id: 1, antal: 1 },
//       { id: 2, antal: 1 },
//    ];

//    taBort(korg, 1);

//    assertEqual(korg, [
//       { id: 1, antal: 1 },
//       { id: 2, antal: 1 },
//    ]);
// });

// // *** Test 3: Testar om ett okänt id hanteras korrekt.
// // Funktionen riskerar att ta bort sista raden i korgen. ***

// import { test, assertEqual } from "./testlib";
// import { taBort } from "./korg";

// test("taBort: okänt id ska inte ta bort sista raden", () => {
//    const korg = [
//       { id: 1, antal: 1 },
//       { id: 2, antal: 1 },
//    ];

//    const resultat = taBort(korg, 99);

//    assertEqual(resultat, [
//       { id: 1, antal: 1 },
//       { id: 2, antal: 1 },
//    ]);
// });
// Test 1, 2 och 3 ovan ger ytterligare röda fel i tests.html.

// Sammanfattning av testerna:

import { test, assertEqual } from "./testlib";
import { laggTill, taBort } from "./korg";

// Test 1: Samma ID som sträng ska öka befintlig rad
test("laggTill: id som sträng ökar samma rad", () => {
   assertEqual(laggTill([{ id: 1, antal: 1 }], "1"), [{ id: 1, antal: 2 }]);
});

// Test 2: taBort ska inte ändra originalkorgen
test("taBort: originalkorgen ska vara oförändrad", () => {
   const korg = [
      { id: 1, antal: 1 },
      { id: 2, antal: 1 },
   ];

   taBort(korg, 1);

   assertEqual(korg, [
      { id: 1, antal: 1 },
      { id: 2, antal: 1 },
   ]);
});

// Test 3: Okänt ID ska inte ta bort sista artikeln
test("taBort: okänt id ska inte ta bort sista raden", () => {
   const korg = [
      { id: 1, antal: 1 },
      { id: 2, antal: 1 },
   ];

   const resultat = taBort(korg, 99);

   assertEqual(resultat, [
      { id: 1, antal: 1 },
      { id: 2, antal: 1 },
   ]);
});

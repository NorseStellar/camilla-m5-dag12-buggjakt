# Buggjakt: logg

Appen har **elva buggar**. Några syns som röda tester, andra syns bara om du läser koden, provar appen eller använder DevTools. Skriv en rad per bugg du hittar. Gör två omgångar: först prova och felsöka, sedan läsa koden.

## Omgång 1: prova och felsök (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom (vad såg du?) | Fil och rad | Hur hittade du den? (test, DevTools, läsning) | Rättad? |
| --- | --------------------- | ----------- | --------------------------------------------- | ------- |
| 1   |                       |             |                                               |         |

Antal buggar jag hittade i omgång 1: 15:30-15:40 Manuell testning av index.html
Alla länkar saknas, kommer inte till någon annan sida. 'Meny' går inte att klicka vidare på.
Dropdown-menyn med artiklar, kategorierna saknar bildlänkar.
Kryssrutan för Bara vegetariskt - visar fel vid iklickad och urklick laddar inte in hela menyn igen.
Varukorgen tar emot rätt antal valda artiklar men summan är nollställd.
Meddelanderutan tar emot text- och siffertecken - men det går inte att submitta någonstan, därmed ej få iväg meddelandet.
'Lagt i korgen' visas då jag lägger till första varan och stannar kvar. Fyller inte någon funktion framgent.

## Omgång 2: läs koden (20 minuter)

Tid start: \_**\_ Tid slut: \_\_**

| #   | Symptom eller misstanke | Fil och rad | Bekräftat med test eller DevTools? | Rättad? |
| --- | ----------------------- | ----------- | ---------------------------------- | ------- |
| 1   |                         |             |                                    |         |

Antal nya buggar jag hittade i omgång 2:
korg.ts:
taBort() använder splice() som ändrar den ursprungliga varukorgen i stället för att returnera en ny array.

Om artikeln inte hittas returnerar findIndex() värdet -1. splice(-1, 1) tar då bort den sista artikeln i varukorgen.

ID jämförs strikt, vilket kan ge fel om ID förekommer som både nummer och sträng.

totalPris() summerar bara styckpriset och tar inte hänsyn till antalet artiklar. Beräkningen ska multiplicera priset med rad.antal.

laggTill() kan skapa dubbla rader om samma ID förekommer med olika datatyper.

## Så hittade jag dem (strategi)

Genom kodläsning och kontroll av funktioner.
Testa buggarna manuellt i terminalen med Node.
Automatisera testerna.

Vilka metoder fungerade bäst? (Rödgröna tester? Console? Network? Läsa koden?)
Vid manuell sökning är ESLint bra initialt för att se fel i koden men därefter behövde
jag mer support med testmallar som nu ligger i tests-egna.ts.

## Ett test per bugg

Pekar på vilket test i src/tests-egna.ts som visar varje bugg (rött före, grönt efter):

| #   | Test |
| --- | ---- |
| 1   |      |

## Reflektion

Vilken bugg var svårast att hitta, och varför? Vilken hade du aldrig hittat utan verktyg?

// Är kaféet öppet vid ett visst tillfälle?
// Vardagar 07:00 till 18:00, helger (lördag och söndag) 09:00 till 16:00. Öppnar vid starttiden, stänger vid sluttiden.
//Note to self: JS tolkar det inte som att dagen är söndag eller lördag.
// Uttrycket || 6 blir alltid sant eftersom 6 är ett värde som räknas som sant.
// Båda dagarna ska jämföras var för sig.

export function arOppetNu(datum: Date): boolean {
   const dag = datum.getDay();
   const helg = dag === 0 || dag === 6;
   // const helg = dag === 0 || 6;
   const oppnar = helg ? 9 : 7;
   const stanger = helg ? 16 : 18;
   const timme = datum.getHours();
   return timme >= oppnar && timme < stanger;
}

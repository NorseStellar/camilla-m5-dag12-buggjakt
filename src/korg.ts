import type { Ratt, KorgRad } from "./typer";

// Lägger till en rätt eller ökar antalet om den redan finns.
export function laggTill(korg: KorgRad[], id: number | string): KorgRad[] {
   const rattId = Number(id);
   const finns = korg.find((rad) => rad.id === rattId);

   if (finns) {
      return korg.map((rad) => (rad.id === rattId ? { ...rad, antal: rad.antal + 1 } : rad));
   }

   return [...korg, { id: rattId, antal: 1 }];
}

// Tar bort en rätt utan att förändra originalkorgen.
export function taBort(korg: KorgRad[], id: number | string): KorgRad[] {
   const rattId = Number(id);

   return korg.filter((rad) => rad.id !== rattId);
}

// Räknar ut totalsumman i korgen.
export function totalPris(korg: KorgRad[], meny: Ratt[]): number {
   let summa = 0;

   for (const rad of korg) {
      const ratt = meny.find((r) => r.id === rad.id);

      if (ratt) {
         summa += ratt.pris * rad.antal;
      }
   }

   return summa;
}

// Räknar samman antalet varor.
export function antalSt(korg: KorgRad[]): number {
   return korg.reduce((summa, rad) => summa + rad.antal, 0);
}

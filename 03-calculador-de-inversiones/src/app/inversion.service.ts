import { Injectable, signal } from "@angular/core";
import { infoResultados, IngresoInversion } from "./ingreso-inversion.model";

@Injectable({
    providedIn: 'root'

})
export class InversionService{

    resultado = signal<infoResultados[]>([]);
    alCalcularResultadosInversion(info: IngresoInversion)
 {
    // descomponemos el objeto info en variables
    const { inversionInicial, inversionAnual, rendimientoEsperado, duracion } = info;
    let valorInversion = inversionInicial;
    const datosAnuales= [];

    for (let i = 0; i < duracion; i++) {
      const anio = i + 1;
      const interesGanadoEnAnio = valorInversion * (rendimientoEsperado / 100);
      valorInversion += interesGanadoEnAnio + inversionAnual;
      const interesTotal =
        valorInversion - inversionAnual * anio - inversionInicial;
      datosAnuales.push({
        anio: anio,
        interes: interesGanadoEnAnio,
        valorFinalAnio: valorInversion,
        inversionAnual: inversionAnual,
        interesTotal: interesTotal,
        montoTotalInvertido: inversionInicial + inversionAnual * anio,
      });
    }
    return this.resultado.set(datosAnuales);
  }
}


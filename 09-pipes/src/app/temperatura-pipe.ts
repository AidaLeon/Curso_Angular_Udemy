import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temp',
  standalone: true,
})
export class TemperaturaPipe implements PipeTransform {
  transform(
    temperatura: number | string | null,
    tipoEntrada: 'cel' | 'fah',
    tipoSalida?: 'cel' | 'fah',
  ) {

    if (!temperatura) {
      return temperatura;
    }

    let val: number;
    if (typeof temperatura === 'string') {
      val = parseFloat(temperatura);
    } else {
      val = temperatura;
    }
    let temperaturaSalida: number;
    if (tipoEntrada === 'cel' && tipoSalida === 'fah') {
      temperaturaSalida = val + 9 / 5 + 32;
    } else if (tipoEntrada === 'fah' && tipoSalida === 'cel') {
      temperaturaSalida = (val - 32) * (5 / 9);
    } else {
      temperaturaSalida = val;
    }
    let simbolo: '°C' | '°F';
    if (!tipoSalida) {
      simbolo = tipoEntrada === 'cel' ? '°C' : '°F';
    } else {
      simbolo = tipoSalida === 'cel' ? '°C' : '°F';
    }

    return `${temperaturaSalida.toFixed(2)} ${simbolo}`;
  }
}

import { Component, input, output, signal } from '@angular/core';
import { Registro } from '../registro.model';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  informacion=input.required<Registro>();

  detallesVisible = signal(false);

  cerrado = output();

  alAternarDetalles() {
    // update permite modificar un valor de la señal basándose en su valor actual
    this.detallesVisible.update((eraVisible) => !eraVisible);
  }

  alMarcarComoCerrado() {
    // no necesita informacion, simplemente emite el evento
    this.cerrado.emit();
  }

}

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InversionService } from '../inversion.service';

@Component({
  selector: 'app-ingreso-usuario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ingreso-usuario.component.html',
  styleUrl: './ingreso-usuario.component.css'
})
export class IngresoUsuarioComponent {
  // @Output() calcular=new EventEmitter<IngresoInversion>();



  

  // aunque sea number en el formulario lo trabjamos como string
  // variables de entrada del usuario
  // inversionInicialIngresada = '0';
  // inversionAnualIngresada = '0';
  // rendimientoEsperadoIngresado = '5';
  // duracionIngresada = '10';

  inversionInicialIngresada = signal('0');
  inversionAnualIngresada = signal('0');
  rendimientoEsperadoIngresado = signal('5');
  duracionIngresada = signal('10');

  // constructor(private inversionService: InversionService){};

  inversionService=inject(InversionService);

  alEnviar(){
    this.inversionService.alCalcularResultadosInversion({
      inversionInicial: +this.inversionInicialIngresada(),
      inversionAnual: +this.inversionAnualIngresada(),
      rendimientoEsperado: +this.rendimientoEsperadoIngresado(),
      duracion: +this.duracionIngresada(),
    });
    // reseteamos el formulario
    this.inversionInicialIngresada.set('0');
    this.inversionAnualIngresada.set('0');
    this.rendimientoEsperadoIngresado.set('5');
    this.duracionIngresada.set('10');
  }

}

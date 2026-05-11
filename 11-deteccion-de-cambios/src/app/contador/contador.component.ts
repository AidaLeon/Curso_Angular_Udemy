import { ChangeDetectionStrategy, Component, inject, NgZone, OnInit, signal } from '@angular/core';

import { MensajeInfoComponent } from '../mensaje-info/mensaje-info.component';

@Component({
  selector: 'app-contador',
  standalone: true,
  templateUrl: './contador.component.html',
  styleUrl: './contador.component.css',
  imports: [MensajeInfoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
 })
export class ContadorComponent implements OnInit{

  // NgZone permite acceder al ciclo de vida de Angular y detectar cambios en el DOM de forma asincrona
  private zone= inject(NgZone);

  contador = signal(0);

  get salidaDepuracion() {
    console.log('[Contador] Enlace "salidaDepuracion" re-evaluado.');
    return 'Salida de Depuración del Componente Contador';
  }

  ngOnInit(){
    setTimeout(() => {
      this.contador.set(0);
    },  4000);

    this.zone.runOutsideAngular(() => {
      setTimeout(() => {
      console.log('Tiempo vencido');
    },  5000);
    })
    
  }

  

  alDecrementar() {
    this.contador.update((contadorAnterior) => contadorAnterior - 1);
  }

  alIncrementar() {
    this.contador.update((contadorAnterior) => contadorAnterior + 1);
  }
} 
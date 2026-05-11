import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Lugar } from '../lugar.model';
import { LugaresComponent } from '../lugares.component';
import { ContenedorLugaresComponent } from '../contenedor-lugares/contenedor-lugares.component';

import { ServicioLugares } from '../lugares.service';

@Component({
  selector: 'app-lugares-disponibles',
  standalone: true,
  templateUrl: './lugares-disponibles.component.html',
  styleUrl: './lugares-disponibles.component.css',
  imports: [LugaresComponent, ContenedorLugaresComponent],
})
export class LugaresDisponiblesComponent implements OnInit {
  lugares = signal<Lugar[] | undefined>(undefined);
  estaRebiendo = signal(false);
  error = signal('');

  private servicioLugares = inject(ServicioLugares);

  private destroyRef = inject(DestroyRef);

  // constructor(private htttpClient: HttpClient){};

  ngOnInit() {
    this.estaRebiendo.set(true);
    const subscription = this.servicioLugares.cargarLugaresDisponibles()

      .subscribe({
        next: (lugares) => {
          console.log(lugares);
          this.lugares.set(lugares);
        },
        error: (error: Error) => {
          console.error(error.message);
          this.error.set(error.message);
        },
        complete: () => {
          this.estaRebiendo.set(false);
        },
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  alSeleccionarLugar(lugarSeleccionado: Lugar) {
    const suscripcion = this.servicioLugares.agregarLugarALugaresUsuario(lugarSeleccionado);
    this.destroyRef.onDestroy(() => {
      suscripcion.unsubscribe();
    });
  }
}

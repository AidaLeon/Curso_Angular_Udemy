import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Lugar } from '../lugar.model';
import { ContenedorLugaresComponent } from '../contenedor-lugares/contenedor-lugares.component';
import { LugaresComponent } from '../lugares.component';
import { HttpClient } from '@angular/common/http';
import { ServicioLugares } from '../lugares.service';


@Component({
  selector: 'app-lugares-usuario',
  standalone: true,
  templateUrl: './lugares-usuario.component.html',
  styleUrl: './lugares-usuario.component.css',
  imports: [ContenedorLugaresComponent, LugaresComponent],
})
export class LugaresUsuarioComponent implements OnInit {
  
  
    estaRebiendo = signal(false);
    error = signal('');
    private servicioLugares = inject(ServicioLugares);
  
    lugares= this.servicioLugares.lugaresUsuarioCargados;
    // sirve para hacer peticiones http
    private htttpClient = inject(HttpClient);
  
    private destroyRef = inject(DestroyRef);

  ngOnInit() {
      this.estaRebiendo.set(true);
      const subscription = this.servicioLugares.cargarLugaresUsuario()
  
        .subscribe({
          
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

  alEliminarLugar(lugar: Lugar) {
    const suscripcion = this.servicioLugares.eliminarLugarUsuario(lugar)
    .subscribe();

    this.destroyRef.onDestroy(() => {
      suscripcion.unsubscribe();
    });
  }
}

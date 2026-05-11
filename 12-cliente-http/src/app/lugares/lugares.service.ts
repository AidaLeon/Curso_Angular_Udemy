import { inject, Injectable, signal } from '@angular/core';

import { Lugar } from './lugar.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, tap, throwError } from 'rxjs';
import { ErrorService } from '../compartido/error.service';

@Injectable({
  providedIn: 'root',
})
export class ServicioLugares {
  private httpClient = inject(HttpClient);

  private lugaresUsuario = signal<Lugar[]>([]);

  lugaresUsuarioCargados = this.lugaresUsuario.asReadonly();


  private errorService = inject(ErrorService);

  private traerLugares(url: string, mensajeError: string) {
    return this.httpClient.get<{ lugares: Lugar[] }>(url).pipe(
      map((datosrespuesta) => datosrespuesta.lugares),
      catchError((error) => {
        console.error(error.message);
        return throwError(() => new Error(mensajeError));
      }),
    );
  }

  cargarLugaresDisponibles() {
    return this.traerLugares(
      'http://localhost:3000/lugares',
      'Algo salió mal a los lugares disponibles',
    );
  }

  cargarLugaresUsuario() {
    return this.traerLugares(
      'http://localhost:3000/lugares-usuario',
      'Algo salió mal al cargar lugares favoritos',
    ).pipe(
      // como subscribe funciona tap es para ejecutar código sin modificar el flujo de datos, en este caso para actualizar el signal con los lugares del usuario
      tap({
        next: (lugaresUsuario) => this.lugaresUsuario.set(lugaresUsuario),
      }),
    );
  }

  agregarLugarALugaresUsuario(lugar: Lugar) {
    const lugaresAntiguos = this.lugaresUsuario();
    if(!lugaresAntiguos.some(l => l.id === lugar.id)) {
      this.lugaresUsuario.set([...lugaresAntiguos, lugar]);
    }
    
    return this.httpClient
      .put(`http://localhost:3000/lugares-usuario`, { placeId: lugar.id })
      .pipe(
        catchError((error) => {
          this.lugaresUsuario.set(lugaresAntiguos);
          this.errorService.mostrarerror('Algo salió mal al agregar el lugar a favoritos');
          return throwError(() => new Error('Algo salió mal al agregar el lugar a favoritos'));
        }),
      )
      .subscribe({
        next: (datosRespuesta) => {
          console.log(datosRespuesta);
        },
      });
  }

  eliminarLugarUsuario(lugar: Lugar) {
    const lugaresAntiguos = this.lugaresUsuario();
    if(lugaresAntiguos.some(l => l.id === lugar.id)) {
      this.lugaresUsuario.set(lugaresAntiguos.filter((l) => l.id !== lugar.id));
    }

    return this.httpClient
      .delete(`http://localhost:3000/lugares-usuario/`+lugar.id)
      .pipe(
         catchError((error) => {
          this.lugaresUsuario.set(lugaresAntiguos);
          this.errorService.mostrarerror('Algo salió mal al eliminar el lugar de favoritos');
          return throwError(() => new Error('Algo salió mal al eliminar el lugar de favoritos'));
        }),
      )
      
  }
}

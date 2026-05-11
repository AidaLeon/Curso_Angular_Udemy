import { inject, Injectable, signal } from '@angular/core';
import { EstadoTarea, Tarea } from './tareas/tarea.model';
import { RegistroService } from './registro.service';


// es la forma que se suele hacer 
// @Injectable({
//   providedIn: 'root',
// })
export class TareasService {
  private tareas = signal<Tarea[]>([]);
  private registroService = inject(RegistroService);
  todasLasTareas = this.tareas.asReadonly();

  agregarTarea(datosDeTarea: { titulo: string; descripcion: string }) {
    const nuevaTarea: Tarea = {
      ...datosDeTarea,
      id: Math.random().toString(),
      estado: 'ABIERTA',
    };
    this.tareas.update((tareasViejas) => [...tareasViejas, nuevaTarea]);

    this.registroService.log(`Tarea ${nuevaTarea.titulo} agregada`);
  }

  actualizarEstadoTarea(tareaId: string, nuevoEstado: EstadoTarea) {
    this.tareas.update((tareasViejas) => {
      return tareasViejas.map((tarea) =>
        tarea.id === tareaId ? { ...tarea, estado: nuevoEstado } : tarea,
      );
    });
    this.registroService.log(`Estado de la Tarea cambia a  ${nuevoEstado}`);
  }
}

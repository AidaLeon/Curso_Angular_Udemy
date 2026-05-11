import { Injectable } from "@angular/core";
import { NuevaTareaInfo } from "./tarea/tarea.model";

// @Injectable() sirve para indicar que la clase es un servicio y se puede inyectar
@Injectable({providedIn: 'root'})
export class TareasService {

      private tareas= [
        {
          id: 't1',
          idUsuario: 'u1',
          titulo: 'Dominar Angular',
          resumen: 'Aprender todas las características básicas y avanzadas de Angular',
          expira: '2025-01-01',
        },
        {
          id: 't2',
          idUsuario: 'u3',
          titulo: 'Crear el primer prototipo',
          resumen: 'Crear el primer prototipo del sitio web de la tienda',
          expira: '2025-11-05',
        },
        {
          id: 't3',
          idUsuario: 'u3',
          titulo: 'Preparar la plantilla del carrito',
          resumen: 'Preparar y describir una plantilla de carrito de compras de la tienda online',
          expira: '2025-05-16',
        },
      ];

      constructor() {
        const tareas= localStorage.getItem('tareas');
        if (tareas) {
          this.tareas = JSON.parse(tareas);
        }
      }

    obtenerTareasDeUsuario(idUsuario: string) {
      return this.tareas.filter(t => t.idUsuario === idUsuario);
    }

    agregarTarea(infoDeTarea: NuevaTareaInfo, idUsuario: string) {
        this.tareas.push({
        id: 't'+(this.tareas.length + 1),
        idUsuario: idUsuario,
        titulo: infoDeTarea.titulo,
        resumen: infoDeTarea.resumen,
        expira: infoDeTarea.expira
        });
        this.guardarTareas();
    }

    eliminarTarea(id: string) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardarTareas();
    }

    private guardarTareas() {
        localStorage.setItem('tareas', JSON.stringify(this.tareas));
    }

}
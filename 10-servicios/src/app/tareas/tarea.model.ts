import { InjectionToken, Provider } from "@angular/core";

export type EstadoTarea = 'ABIERTA' | 'EN_PROGRESO' | 'COMPLETADA';

type OpcionesEstadoTarea = {
  valor: 'abierta' | 'en-progreso' | 'completada';
  estadoTarea: EstadoTarea;
  texto: string;
}[];

export const OPCIONES_ESTADO_TAREA = new InjectionToken<OpcionesEstadoTarea>('opciones-estado-tarea');

export const opcionesestadoTarea: OpcionesEstadoTarea = [
  {
    valor: 'abierta',
    estadoTarea: 'ABIERTA',
    texto: 'Abierta',
  },
  {
    valor: 'en-progreso',
    estadoTarea: 'EN_PROGRESO',
    texto: 'En Progreso',
  },
  {
    valor: 'completada',
    estadoTarea: 'COMPLETADA',
    texto: 'Completada',
  },
];

export const proveedorOpcionesEstadoTarea: Provider = {
  provide: OPCIONES_ESTADO_TAREA,
  useValue: opcionesestadoTarea
}
export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
}

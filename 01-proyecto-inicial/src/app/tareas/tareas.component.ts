import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TareaComponent } from "./tarea/tarea.component";
import { type NuevaTareaInfo} from './tarea/tarea.model';
import {  TareaNuevaComponent } from "./tarea-nueva/tarea-nueva.component";
import { TareasService } from './tareas.service';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [TareaComponent, TareaNuevaComponent],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css'
})
export class TareasComponent {
  
  @Input({required: true}) nombre!: string;

  @Input({required: true}) idUsuario!: string;

  estaAgregandoTareaNueva = false;

  // obtenemos todo de tareas servicio
  constructor(private tareasService: TareasService) {};



  get tareasSeleccionados() {
    return this.tareasService.obtenerTareasDeUsuario(this.idUsuario);
    
  }


  
  alAgregarTarea() {
    this.estaAgregandoTareaNueva=true;
  }

  alCerrarTareaNueva() {
    this.estaAgregandoTareaNueva = false;
   }

}

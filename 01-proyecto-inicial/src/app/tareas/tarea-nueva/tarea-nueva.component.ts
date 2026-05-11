import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { type NuevaTareaInfo } from '../tarea/tarea.model';
import { TareasService } from '../tareas.service';


@Component({
  selector: 'app-tarea-nueva',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tarea-nueva.component.html',
  styleUrl: './tarea-nueva.component.css'
})
export class TareaNuevaComponent {
  @Input({required: true}) idUsuario !: string;
  @Output() cerrar = new EventEmitter<void>();

   tituloIngresado = '';
   resumenIngresado = '';
   fechaIngresada = '';

  //  injectar el servicio más moderno
   private tareasService=inject(TareasService);
   alCancelar() {
    this.cerrar.emit();
   }

   enviarTarea() {
    this.tareasService.agregarTarea({
      titulo: this.tituloIngresado,
      resumen: this.resumenIngresado,
      expira: this.fechaIngresada
    },this.idUsuario)
    this.cerrar.emit();
   }

}

import { Component, ElementRef, Inject, inject, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareasService } from '../../tareas.services';
import { tareasServiceToken } from '../../../main';

@Component({
  selector: 'app-nueva-tarea',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './nueva-tarea.component.html',
  styleUrl: './nueva-tarea.component.css',
})
export class NuevaTareaComponent {
  private formularioEl = viewChild<ElementRef<HTMLFormElement>>('formulario');
 
  // usamos tareas.service.ts lo hacemos de esta forma para que otros 
  constructor(@Inject(tareasServiceToken) private tareasService: TareasService) {};

  onAgregarTarea(titulo: string, descripcion: string) {
    this.tareasService.agregarTarea({ titulo, descripcion });  
    this.formularioEl()?.nativeElement.reset();
  }
} 
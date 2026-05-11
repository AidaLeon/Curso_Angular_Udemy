import { Component } from '@angular/core';

import { NuevaTareaComponent } from './nueva-tarea/nueva-tarea.component';
import { ListaTareasComponent } from './lista-tareas/lista-tareas.component';
// import { TareasService } from '../tareas.services';

@Component({
  selector: 'app-tareas',
  standalone: true,
  templateUrl: './tareas.component.html',
  imports: [NuevaTareaComponent, ListaTareasComponent],
  // providers: [TareasService],
})
export class TareasComponent {} 
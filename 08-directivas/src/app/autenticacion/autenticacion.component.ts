import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AutenticacionService } from './autenticacion.service';
import { MonitorDirective } from '../monitor.directive';

@Component({
  selector: 'app-autenticacion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './autenticacion.component.html',
  styleUrl: './autenticacion.component.css',
  // hostDirectives permite usar la directiva MonitorDirective en el template de este componente sin necesidad de importarla en el módulo o en el componente padre
  hostDirectives: [MonitorDirective]
})
export class AutenticacionComponent {
  email = signal('');
  clave = signal('');
  // Inyectamos el servicio de autenticación para poder usarlo en el método alEnviar
  private autenticacionService = inject(AutenticacionService);

  alEnviar() {
    this.autenticacionService.autenticar(this.email(), this.clave());
  }
}

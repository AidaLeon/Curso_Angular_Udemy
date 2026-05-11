import { Component } from '@angular/core';
import { EncabezadoComponent } from "./encabezado/encabezado.component";
import { UsuarioComponent } from "./usuario/usuario.component";
import { USUARIOS_FALSOS } from "./usuarios-falsos";
import { TareasComponent } from './tareas/tareas.component';

@Component({
  selector: 'app-raiz',
  standalone: true,
  imports: [EncabezadoComponent, UsuarioComponent, TareasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  usuarios = USUARIOS_FALSOS;

  // con ? le decimos que puede ser nulo
  idUsuarioSeleccionado?: string;


  // datos que se envian desde el hijo
  alSeleccionarUsuario(id: string) {
   this.idUsuarioSeleccionado = id;
  }

  get usuarioSeleccionado() {
    // ponemos ! para decirle que no es nulo
    return this.usuarios.find(u => u.id === this.idUsuarioSeleccionado);
  }
}

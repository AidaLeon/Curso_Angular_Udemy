import { Component } from '@angular/core';
import { Registro } from './registro.model';
import { NuevoRegistroComponent } from "./nuevo-registro/nuevo-registro.component";
import { RegistroComponent } from "./registro/registro.component";

@Component({
  selector: 'app-registros',
  standalone: true,
  imports: [NuevoRegistroComponent, RegistroComponent],
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.css'
})
export class RegistrosComponent {

  // cegemos el model de Registro creado en el archivo registro.model.ts, para definir el tipo de datos que tendrá el array de registros.
  registros: Registro[] = [];

  alAgregar(informacionRegistro: { titulo: string; texto: string }) {
    const registro: Registro = {
      id: Math.random().toString(), 
      // pasamos los valores pasados por el componente hijo a las propiedades del nuevo registro, asegurándonos de que coincidan con la estructura definida en el modelo Registro.
      nombre: informacionRegistro.titulo,
      textoPedido: informacionRegistro.texto,
      estado: 'abierto' // Por defecto, el estado es 'abierto'
    };
    this.registros.push(registro);
  }

  alCerrarRegistro(id: string) {
    this.registros = this.registros.map(registro => {
      if (registro.id === id) {
        // cuando encontramos el registro con el id que queremos cerrar, devolvemos una nueva versión de ese registro
        //  con el estado cambiado a 'cerrado'. Para los demás registros, simplemente los devolvemos sin cambios.
        return { ...registro, estado: 'cerrado' }; // Cambia el estado a 'cerrado'
      }
      return registro;
    });
  }

}


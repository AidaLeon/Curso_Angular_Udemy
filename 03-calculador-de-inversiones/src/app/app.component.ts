import { Component, signal } from '@angular/core';
import { EncabezadoComponent } from './encabezado/encabezado.component';
import { IngresoUsuarioComponent } from './ingreso-usuario/ingreso-usuario.component';
import { ResultadosInversionComponent } from './resultados-inversion/resultados-inversion.component';

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [EncabezadoComponent, IngresoUsuarioComponent, ResultadosInversionComponent],
})
export class AppComponent {

  // creamos un array para almacenar los resultados y lo inicializamos con array vacio
  // resultado: infoResultados[]=[];

  
  
}

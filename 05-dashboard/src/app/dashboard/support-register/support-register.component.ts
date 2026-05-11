import { Component } from '@angular/core';
import { NuevoRegistroComponent } from "../registros/nuevo-registro/nuevo-registro.component";
import { RegistrosComponent } from "../registros/registros.component";

@Component({
  selector: 'app-support-register',
  standalone: true,
  imports: [NuevoRegistroComponent, RegistrosComponent],
  templateUrl: './support-register.component.html',
  styleUrl: './support-register.component.css'
})
export class SupportRegisterComponent {

}

import { Component } from '@angular/core';
import { BotonComponent } from "../compartida/boton/boton.component";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [BotonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}

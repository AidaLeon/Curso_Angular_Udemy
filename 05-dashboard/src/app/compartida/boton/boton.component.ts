import { Component } from '@angular/core';

@Component({
  // se aplica solo a botones reales, mejorando esos botones que estan en las platillas 
  selector: 'button[appButon]',
  standalone: true,
  imports: [],
  templateUrl: './boton.component.html',
  styleUrl: './boton.component.css'
})
export class BotonComponent {

}

import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-rectangulo',
  standalone: true,
  imports: [],
  templateUrl: './rectangulo.component.html',
  styleUrl: './rectangulo.component.css',
})
export class RectanguloComponent {
  // Pendiente: Implementar vinculación bidireccional personalizada

  // tamanio= input.required<{ancho: string, alto: string}>();

  // tamanioChange= output<{ancho: string, alto: string}>();

  tamanio= model.required<{ancho: string, alto: string}>();
  
  

  alResetear() {
    this.tamanio.set({ancho: '200', alto: '100'});
  }
}

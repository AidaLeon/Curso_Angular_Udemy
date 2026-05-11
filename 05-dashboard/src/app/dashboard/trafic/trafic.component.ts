import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-trafic',
  standalone: true,
  imports: [],
  templateUrl: './trafic.component.html',
  styleUrl: './trafic.component.css'
})
export class TraficComponent {

 informacionTraficoFalsa = [
    {
      id: 'd1',
      valor: 433,
    },
    {
      id: 'd2',
      valor: 260,
    },
    {
      id: 'd3',
      valor: 290,
    },
    {
      id: 'd4',
      valor: 410,
    },
    {
      id: 'd5',
      valor: 397,
    },
    {
      id: 'd6',
      valor: 488,
    },
    {
      id: 'd47',
      valor: 589,
    },
  ];
  traficoMaximo = Math.max(...this.informacionTraficoFalsa.map((data) => data.valor));
}

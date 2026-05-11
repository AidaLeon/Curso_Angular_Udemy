import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-ciclodevida',
  standalone: true,
  imports: [],
  templateUrl: './ciclodevida.component.html',
  styleUrl: './ciclodevida.component.css',
})
export class CiclodevidaComponent
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() texto?: string;

  constructor() {
    console.log('CONSTRUCTOR');
  }

  // Se ejecuta una sola vez, justo después del primer ngOnChanges.
  //  Es el lugar ideal para inicializar datos que dependen de los inputs, o para hacer llamadas a servicios.
  ngOnInit() {
    console.log('ngOnInit');
  }

  // ngOnChanges coje el input que cambia y lo muestra por consola, se ejecuta cada vez que cambia el valor del input
  ngOnChanges(cambia: SimpleChanges) {
    console.log('ngOnChanges');
    console.log(cambia);
  }

  // ngDoCheck se ejecuta cada vez que se detecta un cambio en el componente, 
  // incluso si no es un cambio en un input, se ejecuta cada vez que se detecta un cambio en el componente
  ngDoCheck() {
    console.log('ngDoCheck');
  }

  // ngAfterContentInit se ejecuta cuando se carga el contenido del componente
  ngAfterContentInit() {
    console.log('ngAfterContentInit');
  }

  ngAfterContentChecked() {
    console.log('ngAfterContentChecked');
  }

  // Se ejecuta cuando la vista (el HTML del componente y sus hijos) ya se dibujó completamente.
  ngAfterViewInit() {
    console.log('ngAfterViewInit');
  }

  // Se ejecuta cada vez que Angular termina de revisar si hubo cambios en tu HTML.
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked');
  }


  // Se ejecuta justo antes de que el componente desaparezca de la pantalla.
// Cuándo usarlo: Obligatorio para limpiar setInterval, setTimeout o desuscribirse de Observables. Evita que tu app se vuelva lenta por "basura" acumulada.
  ngOnDestroy() {
    console.log('ngOnDestroy');
  }
}

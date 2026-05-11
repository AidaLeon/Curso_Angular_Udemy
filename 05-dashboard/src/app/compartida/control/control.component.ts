import { afterNextRender, afterRender, Component, contentChild, ContentChild, ContentChildren, ElementRef, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  // mete el class control al app-control.
  // Es la forma recomendada
  host: {class: 'control',
    // hostListener se usa para escuchar eventos se pone en string el evento
    '(click)': 'alClickear()'
  }
})

export class ControlComponent {


  // constructor() {

  //   // Se ejecuta cada vez que Angular termina de sincronizar cualquier cambio en el DOM de toda la aplicación.
  //   afterRender(() => {
  //     console.log('Después de renderizar el componente');
  //   });

  //   // Se ejecuta una única vez, justo después de que el componente se haya dibujado por primera vez en el navegador.
  //   afterNextRender(() => {
  //     console.log('Después del siguiente renderizado del componente');
  //   });
    
  // }



  etiqueta= input.required<string>();

  public el=inject(ElementRef);
  // ElementRef es un servicio que nos da acceso al elemento del DOM que representa a este componente, es decir, el app-control


  // cogemos el nombre de la variable
  // @ContentChild('input') private control?: ElementRef<HTMLInputElement> | ElementRef<HTMLTextAreaElement>;

  private control= contentChild<HTMLInputElement|HTMLTextAreaElement>('input');


  // mete el class control al app-control
  // @HostBinding('class') nombreClase  = 'control';

  // hostListener se usa para escuchar eventos
  // @HostListener('click') alClickear() {
  //   console.log('click');
  // }
  alClickear() {
    console.log('click');
    console.log(this.el);
    console.log(this?.control());
  }

}

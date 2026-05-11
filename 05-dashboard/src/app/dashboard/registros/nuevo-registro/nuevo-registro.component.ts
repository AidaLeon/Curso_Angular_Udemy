import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, output, Output, viewChild, ViewChild, ViewChildren } from '@angular/core';
import { BotonComponent } from "../../../compartida/boton/boton.component";
import { ControlComponent } from "../../../compartida/control/control.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nuevo-registro',
  standalone: true,
  imports: [BotonComponent, ControlComponent, FormsModule],
  templateUrl: './nuevo-registro.component.html',
  styleUrl: './nuevo-registro.component.css'
})
export class NuevoRegistroComponent implements OnInit ,AfterViewInit{

  // Utilizamos ViewChild para obtener una referencia al formulario en el template

  // @ViewChild('miFormulario') private miFormulario?: ElementRef<HTMLFormElement>;

  //  de esta manera trabaja con signals
  // recordamos que tenemos que poner que el tipo de dato que va a devolver es un HTMLFormElement,
  //  y también tenemos que poner el signo de interrogación para indicar que esta propiedad puede ser undefined
  
  
  private miFormulario = viewChild<ElementRef<HTMLFormElement>>('miFormulario');
  // private miFormulario = viewChild.required<HTMLFormElement>('miFormulario');

  // // ViewChildren es el pluran coge una coleccion de elementos
  // @ViewChildren('') ;


  // @Output() enviar = new EventEmitter<{ titulo: string; descripcion: string }>(); // agregar

  agregar= output<{ titulo: string; texto: string }>(); // agregar

  tituloIngreado = '';
  textoIngresado = '';

  ngOnInit(): void {
    console.log('onInit');
    console.log(this.miFormulario()?.nativeElement);
  }




  ngAfterViewInit(): void {
    console.log('Despues de inicializar la vista');
    console.log(this.miFormulario()?.nativeElement);
    
  }

  alEnviar() {
    
      this.agregar.emit({ titulo: this.tituloIngreado, texto: this.textoIngresado });

      this.tituloIngreado = '';
      this.textoIngresado = '';



    // Aquí puedes agregar la lógica para enviar los datos a un servidor o almacenarlos localmente
    // en este caso limpiaremos el formulario después de enviar los datos

    // nativeElement es una propiedad de ElementRef que nos da acceso al elemento DOM real, en este caso el formulario, y luego llamamos al método reset() para limpiar los campos del formulario.
    // this.miFormulario?.nativeElement.reset();

      // this.miFormulario()?.nativeElement.reset();
      // this.miFormulario().reset();
  }

}

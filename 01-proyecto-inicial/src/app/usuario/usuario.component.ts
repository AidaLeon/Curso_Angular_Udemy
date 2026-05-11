import { Component, EventEmitter, Input, Output} from '@angular/core';
import { Usuario } from './usuario.model';
import { TarjetaComponent } from '../compartida/tarjeta/tarjeta.component';

// creamos un tipo
// cuando creamos tipos siempre debe de ser fuera de la clase (objetos y más)
// type Usuario = {
//   id: string,
//   avatar: string,
//   nombre: string,
// }

// // numero random entre 0 y el limite del array
// const indiceAleatorio = Math.floor(Math.random() * USUARIOS_FALSOS.length);
@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [TarjetaComponent],
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css'
})
export class UsuarioComponent {

  // @Input({required: true}) id!: string;
  // // promesa decimos que es requerido y vamos a recibir un string
  // // cogemos datos de otro componente
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) nombre!: string;

  // en ver de ir dato por dato podemos llamar al objeto entero
  // le aseguramos que le enviamos un usuario con !
  @Input({required: true}) usuario!: Usuario;

  // esto crea signals solo de lectura
  // avatar= input.required<string>();
  // nombre= input.required<string>();

  // enviamos datos al padre de tipo string
  @Output() seleccion = new EventEmitter<string>();

  @Input({required: true}) seleccionado!: boolean;

  

  // signals crea new EventEmitter
  //seleccion= output<string>();



   get rutaImagen(){
     return `assets/usuarios/`+this.usuario.avatar;
   }

  // computed para signals se usa para funciones
  // rutaImagen=computed(() => `assets/usuarios/`+this.avatar());


  // funcion de enviar datos
  alSeleccionarUsuario(){
    this.seleccion.emit(this.usuario.id);
  }
}

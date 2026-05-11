import { Directive, ElementRef, inject, input } from "@angular/core";
import { from } from "rxjs";
import { MonitorDirective } from "./monitor.directive";

@Directive({
    selector: '[appEnlaceSeguro]',
    standalone: true,
    host: {
        '(click)': 'alConfirmarSalirPagina($event)'
    },
    hostDirectives: [MonitorDirective]
}
)
export class EnlaceSeguroDirective {

    // usamos alias para poder usar el mismo nombre de la propiedad en la etiqueta a
    parametroConsulta= input('miapp', {alias: 'appEnlaceSeguro'});


    // <ElementRef<HTMLAnchorElement>> → le dices a TypeScript "ese elemento es un <a>
    // 
    private referenciaElemntoHost= inject<ElementRef<HTMLAnchorElement>>(ElementRef);


    constructor() {
        console.log('La directiva del enlace seguro esta activa');
    }



    // MouseEvent sirve para capturar el evento de click en el enlace, y poder usar el método preventDefault para evitar que se redirija al enlace si el usuario no quiere salir de la página
    alConfirmarSalirPagina(event:MouseEvent) {
       const quiereSalir=window.confirm('¿Estás seguro de que quieres salir de esta página?');
    //    si quiere seguir adelante, se redirige al enlace de la etiqueta a, y si no quiere salir, se queda en la página actual
       if (quiereSalir===true) {


        // event.target es el enlace que se hizo click y el as HTMLAnchorElement es para decirle a TypeScript que el elemento es un a
        // href es la propiedad del enlace que contiene la dirección a la que se va a redirigir, y le agregamos el parámetro
        //  from=miapp para saber que el usuario viene de nuestra aplicación
        // 1️Lees el href actual del enlace donde se hizo clic
        const direccion = this.referenciaElemntoHost.nativeElement.href;
        // 2️Agregas el parámetro from=miapp a la dirección del enlace
        (event.target as HTMLAnchorElement).href = direccion + this.parametroConsulta();

        return;
       }
    //    esto hace que se redirija al enlace de la etiqueta a, y nos permite quedarnos en la página si el usuario no quiere salir
         event.preventDefault();
    }

    
}
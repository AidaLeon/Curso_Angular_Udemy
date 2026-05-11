import { Component, DestroyRef, effect, inject, Input, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-service-state',
  standalone: true,
  imports: [],
  templateUrl: './service-state.component.html',
  styleUrl: './service-state.component.css'
})
// Si escribes por error ngOninit (con la 'i' minúscula), TypeScript te mostrará un error rojo inmediatamente avisándote que no has cumplido con la interfaz.
export class ServiceStateComponent implements OnInit, OnDestroy {

 estadoActual = signal<'online' | 'offline' | 'unknown'>('offline');


//  setInterval devuelve un identificador que se puede usar para cancelar el intervalo más tarde con clearInterval, 
// por lo que es importante almacenar ese identificador para evitar problemas de rendimiento o memoria si el componente se destruye antes de que el intervalo se cancele.
 private intervalo?: ReturnType<typeof setInterval>;
//  ReturnType<typeof setInterval> es un tipo de utilidad de TypeScript que infiere el tipo de valor que devuelve la función setInterval.


//  mejor practica con el ciclo de vida del componente, para evitar problemas de rendimiento o memoria
 ngOnInit() {
  // setInterval es una función que ejecuta un bloque de código repetidamente con un retraso fijo entre cada ejecución. 
  // En este caso, el bloque de código se ejecutará cada 3000 milisegundos (3 segundos).
    this.intervalo = setInterval(() => {
      const rnd= Math.random();
      if (rnd > 0.5) {
        this.estadoActual.set('online');
      } else if (rnd > 0.1) {
        this.estadoActual.set('offline');
      }else {
        this.estadoActual.set('unknown');
      }
    }, 3000)
  }
  
  constructor() { 
  // effect hace que la función que le pasamos se ejecute cada vez que cambie el valor de estadoActual, lo que nos permite ver en la consola el estado actual cada vez que se actualiza.
    effect(() => {
      console.log(this.estadoActual());
    });
    console.log(this.estadoActual());
  }

  ngOnDestroy() {
    // Cuando el componente se destruye, cancela el intervalo para evitar problemas de rendimiento o memoria.
    // clearTimeout es la función que se utiliza para cancelar un intervalo establecido con setInterval.
    clearTimeout(this.intervalo);
  }

  // FORMA MODERNA 
//   private destroyRef= inject(DestroyRef);
//  ngOnInit() {

//     this.intervalo = setInterval(() => {
//       const rnd= Math.random();
//       if (rnd > 0.5) {
//         this.estadoActual = 'online';
//       } else if (rnd > 0.1) {
//         this.estadoActual = 'offline';
//       }else {
//         this.estadoActual = 'unknown';
//       }
//     }, 3000);
//     this.destroyRef.onDestroy(() => {
//       clearInterval(this.intervalo);
//     });
//   } 




  ngAfterViewInit() {
    // Aquí puedes colocar el código que deseas ejecutar después de que la vista del componente se haya inicializado.
    // Esto es útil para tareas que requieren acceso a elementos del DOM o para iniciar procesos que dependen de la vista.
    console.log('La vista del componente se ha inicializado.');
  }

  // el contructor se usa para inyectar dependencias y no para lógica de negocio o tareas que puedan afectar el rendimiento del componente, como setInterval, 
  // ya que se ejecuta antes de que el componente esté completamente inicializado y puede causar problemas de rendimiento o memoria si no se maneja correctamente.
//  constructor() {
//     setInterval(() => {
//       const rnd= Math.random();
//       if (rnd > 0.5) {
//         this.estadoActual = 'online';
//       } else if (rnd > 0.1) {
//         this.estadoActual = 'offline';
//       }else {
//         this.estadoActual = 'unknown';
//       }
//     }, 3000)

//   }
}

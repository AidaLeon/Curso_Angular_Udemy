import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  // para poder destruir la subscripcion
  private destroyRef = inject(DestroyRef);

  intervaloPersonal$ = new Observable((suscriptor) => {
    let contador = 0;
    const intervalo = setInterval(() => {
      if (contador > 3) {
        clearInterval(intervalo);
        suscriptor.complete();
      }
      console.log('Emitiendo valor');
      suscriptor.next({
        mensaje: 'Nuevo Valor',
      });
      contador++;
    }, 2000)

  })
  // constructor() {
  //   effect(() => {
  //     console.log('Botón clickeado '+this.cuentaClicks()+ ' veces');
  //   })
  // }

  cuentaClicks= signal(0);
  cuentasClicks$ = toObservable(this.cuentaClicks);
  intervalo$ = interval(1000);
  signalIntervalo= toSignal(this.intervalo$, {initialValue: 0, manualCleanup: true});
   

  ngOnInit(): void {

    this.intervaloPersonal$.subscribe({
      next: (valor) => console.log('Intervalo personal', valor),
      complete: () => console.log('Terminado'),
      error: (error) => console.log('Error', error)
    })

    const subscripcion= this.cuentasClicks$.subscribe({
      next: (cuenta) => 
        console.log('Botón clickeado '+ this.cuentaClicks() + ' veces')
      });
    this.destroyRef.onDestroy(() => {
      subscripcion.unsubscribe();
    });




    // setInterval(() => {
    //   this.intervalo.update(i => i + 1);
    // }, 1000);
    // const subscripcion = interval(1000)
    
    // //  // pipe() es el túnel por donde pasan los valores antes del subscribe,
    // // permite encadenar operadores para transformar o filtrar los datos
    //   .pipe(map((valor) => valor * 2))
    //   // // map() transforma cada valor emitido, como el .map() de los arrays

    //   .subscribe({
    //     next: (valor) => console.log(valor),
    //   });

    // this.destroyRef.onDestroy(() => {
    //   subscripcion.unsubscribe();
    // });
  }

  alClickear(){
    this.cuentaClicks.update(cuentaAnterior => cuentaAnterior + 1);
  }
}

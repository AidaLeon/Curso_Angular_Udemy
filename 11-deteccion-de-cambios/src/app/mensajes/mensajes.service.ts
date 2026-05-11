import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class MensajesService {

    // sirve para comunicarse con el componente hijo ListaMensajes 
    mensajes$ = new BehaviorSubject<string[]>([]);


  private mensajes: string[] = [];
  get todosLosMensajes() {
    return [...this.mensajes];  
  }

  agregarMensaje(mensaje: string) {
    this.mensajes = [...this.mensajes, mensaje];
    this.mensajes$.next([...this.mensajes]);
  }
}
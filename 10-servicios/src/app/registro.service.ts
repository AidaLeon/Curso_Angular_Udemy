import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {

  log(mensaje: string) {
    const marcaTiempo = new Date().toLocaleString();
    console.log(`[${marcaTiempo}] ${mensaje}`);

  }
  
}

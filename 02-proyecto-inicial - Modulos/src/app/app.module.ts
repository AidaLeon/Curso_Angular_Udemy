import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { LOCALE_ID } from '@angular/core';


import { AppComponent } from './app.component';
import { EncabezadoComponent } from './encabezado/encabezado.component';
import { UsuarioComponent } from './usuario/usuario.component';
import { CompartidaModule } from './compartida/compartida.module';
import { TareasModule } from './tareas/tareas.module';

@NgModule({
  // componentes no idependientes
  declarations: [AppComponent, EncabezadoComponent, UsuarioComponent],
  // componentes dependientes
  imports: [BrowserModule, CompartidaModule, TareasModule],
  bootstrap: [AppComponent],
  providers: [
        { provide: LOCALE_ID, useValue: 'es'},
    ],
})
export class AppModule {}

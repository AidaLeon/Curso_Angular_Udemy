import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { TareasService } from './app/tareas.services';
import { InjectionToken } from '@angular/core';

export const tareasServiceToken= new InjectionToken<TareasService>('tareas-service-token');

// esto no permite eliminar el codigo de la consola porque se ejecuta en el navegador y no en el servidor
bootstrapApplication(AppComponent, { providers: [{provide: tareasServiceToken, useClass: TareasService}] }).catch((err) => console.error(err));


// bootstrapApplication(AppComponent).catch((err) => console.error(err));


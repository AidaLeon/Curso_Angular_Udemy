import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permiso } from './autenticacion.model';
import { AutenticacionService } from './autenticacion.service';

@Directive({
  selector: '[appAutenticacion]',
  standalone: true
})
export class AutenticacionDirective {

  tipoDeUsuario= input.required<Permiso>({alias: 'appAutenticacion'});

  private autenticacionService= inject(AutenticacionService);

  // para acceder al ng-template del html
  private templateRef= inject(TemplateRef);

  // lugar en el DOM donde se va a mostrar el ng-template, en este caso es el lugar donde se encuentra la etiqueta con la directiva appAutenticacion
  private viewContainerRef = inject(ViewContainerRef);

  constructor() {
    // Ejecuta un efecto secundario cada vez que los signals que contiene cambian.
    effect(() => {
      if (this.autenticacionService.permisoActivo() === this.tipoDeUsuario()) {
          console.log(this.viewContainerRef.createEmbeddedView(this.templateRef));
        }else {
          console.log(this.viewContainerRef.clear());
        }
    });
  }
}

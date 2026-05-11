import { afterNextRender, Component, DestroyRef, inject, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule],
})
export class LoginComponent {
  // viewChild nos permite acceder a los datos del formulario, como el estado de validación o los valores ingresados por el usuario.
  private form = viewChild.required<NgForm>('form');

  private destroyRef= inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      // valueChanges es un observable que emite eventos cada vez que el valor del formulario cambia, lo que nos permite reaccionar a esos cambios en tiempo real.
      const subscription = this.form().valueChanges?.pipe(debounceTime(500)).subscribe({
        next: (value) => window.localStorage.setItem('form-login-guardado', JSON.stringify({email: value.email})),
      });
      this.destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  alEnviar(datosForm: NgForm) {

    if (datosForm.invalid) {
      console.log('Formulario no válido. Por favor verifica tu entrada.');
      return;
    }

    const email = datosForm.value.email;
    const contrasena = datosForm.value.contrasena;

    console.log(datosForm);
    console.log('Email:', email);
    console.log('Contraseña:', contrasena);

    // necesitamos el .form para acceder a las propiedades del formulario, como reset()
    // reset() restablece el formulario a su estado inicial, limpiando los campos y restableciendo la validación
    datosForm.form.reset();
  }
}

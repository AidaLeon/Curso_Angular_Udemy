import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MensajesService } from '../mensajes.service';

@Component({
  selector: 'app-nuevo-mensaje',
  standalone: true,
  templateUrl: './nuevo-mensaje.component.html',
  styleUrl: './nuevo-mensaje.component.css',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NuevoMensajeComponent {

private mensajesService = inject(MensajesService);

  
  textoIngresado = '';

  get salidaDepuracion() {
    console.log('[NuevoMensaje] Enlace "salidaDepuracion" re-evaluado.');
    return 'Salida de Depuración del Componente NuevoMensaje';
  }

  alEnviar() {
    this.mensajesService.agregarMensaje(this.textoIngresado);
    this.textoIngresado = '';
  }
}

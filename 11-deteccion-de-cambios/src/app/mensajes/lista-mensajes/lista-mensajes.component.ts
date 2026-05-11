import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';
import { MensajesService } from '../mensajes.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-lista-mensajes',
  standalone: true,
  templateUrl: './lista-mensajes.component.html',
  styleUrl: './lista-mensajes.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaMensajesComponent implements OnInit {
  private mensajesService = inject(MensajesService);

  private cdRef = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  mensajes: string[] = [];

  get salidaDepuracion() {
    console.log('[ListaMensajes] Enlace "salidaDepuracion" re-evaluado.');
    return 'Salida de Depuración del Componente ListaMensajes';
  }

  ngOnInit(): void {
    this.mensajesService.mensajes$.subscribe((mensajes) => {
      ((this.mensajes = mensajes), this.cdRef.markForCheck());
    });
    this.destroyRef.onDestroy(() => {
      this.mensajesService.mensajes$.unsubscribe();
    });
  }
}

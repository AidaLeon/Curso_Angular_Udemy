import { Component, computed, inject, Input, input } from '@angular/core';
import { infoResultados, IngresoInversion } from '../ingreso-inversion.model';
import { CurrencyPipe } from '@angular/common';
import { InversionService } from '../inversion.service';

@Component({
  selector: 'app-resultados-inversion',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './resultados-inversion.component.html',
  styleUrl: './resultados-inversion.component.css'
})
export class ResultadosInversionComponent {

  private inversionService=inject(InversionService);

  resultados = computed(() => this.inversionService.resultado());
}

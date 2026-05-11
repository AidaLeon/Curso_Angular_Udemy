import { Component, input, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dashboard-element',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-element.component.html',
  styleUrl: './dashboard-element.component.css',
  // host: {
  //   class: 'dashboard-elemento',
  // }
})
export class DashboardElementComponent {

  // @Input({required: true}) imagen!:{
  //   src: string,
  //   alt: string
  // }

  // @Input({required: true}) titulo!: string;

  imagen= input.required<{src: string, alt: string}>();
  titulo= input.required<string>();

}

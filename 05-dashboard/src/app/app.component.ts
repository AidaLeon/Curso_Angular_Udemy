import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { ServiceStateComponent } from "./dashboard/service-state/service-state.component";
import { TraficComponent } from "./dashboard/trafic/trafic.component";
import { SupportRegisterComponent } from "./dashboard/support-register/support-register.component";
import { DashboardElementComponent } from "./dashboard/dashboard-element/dashboard-element.component";

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, ServiceStateComponent, TraficComponent, SupportRegisterComponent, DashboardElementComponent],
})
export class AppComponent {
  
}

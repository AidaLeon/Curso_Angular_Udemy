import { NgModule } from "@angular/core";
import { TarjetaComponent } from "./tarjeta/tarjeta.component";



@NgModule({
    declarations: [
        TarjetaComponent
    ],
    exports: [
        TarjetaComponent
    ]
})
export class CompartidaModule {

}
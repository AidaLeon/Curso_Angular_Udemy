import { platformBrowser } from "@angular/platform-browser";
import { AppModule } from "./app/app.module";
import { registerLocaleData} from '@angular/common';
import localeEs from '@angular/common/locales/es';
registerLocaleData(localeEs, 'es');

platformBrowser().bootstrapModule(AppModule);





// import { bootstrapApplication } from '@angular/platform-browser';

// import { AppComponent } from './app/app.component';





// bootstrapApplication(AppComponent, {
//     
// }).catch((err) => console.error(err));

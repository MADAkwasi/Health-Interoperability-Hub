import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
// inserted by hamdani
bootstrapApplication(AppComponent, appConfig).catch(console.error);

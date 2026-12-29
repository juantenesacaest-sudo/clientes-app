import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { FooterComponent } from './fooder/fooder.components';
import { HeaderComponent } from './header/header.components';
import { Directiva } from './directiva/directiva';
import { Clientes } from './clientes/clientes';
import { ClienteService } from './clientes/cliente.service';

@NgModule({
  declarations: [App, HeaderComponent, FooterComponent, Directiva, Clientes],
  imports: [BrowserModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideRouter(routes),
    ClienteService,
  ],
  bootstrap: [App],
})
export class AppModule {}

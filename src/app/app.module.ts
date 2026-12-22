import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { FooterComponent } from './fooder/fooder.components';
import { HeaderComponent } from './header/header.components';

@NgModule({
  declarations: [App, HeaderComponent, FooterComponent],
  imports: [BrowserModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideRouter(routes)
  ],
  bootstrap: [App]
})
export class AppModule {}

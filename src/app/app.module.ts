import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app';

import { FooterComponent } from './fooder/fooder.components';
import { HeaderComponent } from './header/header.components';
import { Directiva } from './directiva/directiva';
import { Clientes } from './clientes/clientes';
import { ClienteService } from './clientes/cliente.service';
import { RouterModule, Routes} from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './clientes/auth.interceptor';

const routes: Routes = [
    {path: '', redirectTo: 'cliente', pathMatch: 'full'},
    {path: 'directiva', component: Directiva},
    {path: 'cliente', component: Clientes},
];

@NgModule({
  declarations: [App, HeaderComponent, FooterComponent, Directiva, Clientes],
  imports: [
    BrowserModule, 
    RouterModule.forRoot(routes),
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideRouter(routes),
    ClienteService,
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
  ],
  bootstrap: [App],
})
export class AppModule {}

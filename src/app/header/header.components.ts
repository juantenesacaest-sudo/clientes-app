import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  template: `
    <header>
      <h1>Curso de Angular :D</h1>

      <!-- NUEVO: sección de chips -->
      <div class="chip-list">
        <span class="chip">Hola</span>

        <span class="Hola">
          <img
            src="https://github.com/mdo.png"
            class="chip-img"
            width="30"
            height="30"
            alt=""
          />
          Como estas?
        </span>

        <span class="chip">
          <span class="chip-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
            </svg>
          </span>         
          BIenvenido al curso de Angular :D
        </span>

        @if (showDismissibleChip) {
          <span class="chip">
            Dismissible
            <button
              type="button"
              class="chip-dismiss"
              aria-label="Remove chip"
              (click)="showDismissibleChip = false"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <line x1="4" y1="4" x2="12" y2="12"/>
                <line x1="12" y1="4" x2="4" y2="12"/>
              </svg>
            </button>
          </span>
        }
      </div>
      <!-- FIN: sección de chips -->
    </header>
  `,
  styleUrl: './header.css'
})
export class HeaderComponent {
  showDismissibleChip = true;
}
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar />
    <main class="pt-16 min-h-screen">
      <router-outlet />
    </main>
  `
})
export class MainLayoutComponent {}

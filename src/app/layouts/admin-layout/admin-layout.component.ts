import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, SidebarComponent],
  template: `
    <div class="flex min-h-screen">
      <app-sidebar />
      <main class="flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8 min-h-screen">
        <router-outlet />
      </main>
    </div>
  `
})
export class AdminLayoutComponent {}

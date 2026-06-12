import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div class="w-20 h-20 rounded-2xl bg-card border border-border flex items-center justify-center mb-6">
        <i [class]="icon() + ' text-3xl text-muted'"></i>
      </div>
      <h3 class="text-lg font-semibold text-white mb-2">{{ title() }}</h3>
      <p class="text-sm text-muted max-w-sm">{{ message() }}</p>
    </div>
  `
})
export class EmptyStateComponent {
  icon = input('fa-solid fa-inbox');
  title = input('Nothing here yet');
  message = input('There are no items to display at the moment.');
}

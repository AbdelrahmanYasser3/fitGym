import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="flex flex-col items-center justify-center gap-4 py-12">
      <div class="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      <p class="text-sm text-muted animate-pulse">Loading...</p>
    </div>
  `
})
export class LoadingSpinnerComponent {}

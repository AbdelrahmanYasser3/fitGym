import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="fixed top-20 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="pointer-events-auto glass rounded-xl px-5 py-3.5 flex items-center gap-3 min-w-[300px] max-w-md shadow-2xl animate-slide-in"
          [class]="getTypeClass(toast.type)">
          <i [class]="getIcon(toast.type) + ' text-lg'"></i>
          <span class="text-sm font-medium text-white flex-1">{{ toast.message }}</span>
          <button (click)="toastService.dismiss(toast.id)" class="text-white/50 hover:text-white transition-colors">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes slide-in {
      from { opacity: 0; transform: translateX(100px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .animate-slide-in { animation: slide-in 0.3s ease-out; }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      success: 'fa-solid fa-circle-check text-primary',
      error: 'fa-solid fa-circle-xmark text-danger',
      info: 'fa-solid fa-circle-info text-info',
      warning: 'fa-solid fa-triangle-exclamation text-warning',
    };
    return icons[type] || icons['info'];
  }

  getTypeClass(type: string): string {
    const classes: Record<string, string> = {
      success: 'border-l-4 border-l-primary',
      error: 'border-l-4 border-l-danger',
      info: 'border-l-4 border-l-info',
      warning: 'border-l-4 border-l-warning',
    };
    return classes[type] || '';
  }
}

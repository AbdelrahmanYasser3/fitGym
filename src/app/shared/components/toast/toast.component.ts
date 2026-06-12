import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="fixed top-20 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      @for (t of toasts(); track t.id) {
        <div class="pointer-events-auto glass rounded-xl px-5 py-3.5 flex items-center gap-3 min-w-[280px] max-w-md shadow-2xl animate-slide-in"
             [class]="getClass(t.type)">
          <i [class]="getIcon(t.type) + ' text-lg'"></i>
          <div class="text-sm font-medium text-white flex-1">{{ t.message }}</div>
          <button (click)="dismiss(t.id)" class="text-white/50 hover:text-white transition-colors">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      }
    </div>
  `,
  styles: ["@keyframes slide-in{0%{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}} .animate-slide-in{animation:slide-in .28s ease-out}"]
})
export class ToastComponent {
  private toastService = inject(ToastService);
  toasts = this.toastService.toasts;

  getIcon(type: string) {
    const map: Record<string, string> = {
      success: 'fa-solid fa-circle-check text-primary',
      error: 'fa-solid fa-circle-xmark text-danger',
      info: 'fa-solid fa-circle-info text-info',
      warning: 'fa-solid fa-triangle-exclamation text-warning'
    };
    return map[type] || map['info'];
  }

  getClass(type: string) {
    return type === 'success' ? 'border-l-4 border-l-primary' : type === 'error' ? 'border-l-4 border-l-danger' : '';
  }

  dismiss(id: number) {
    this.toastService.dismiss(id);
  }
}

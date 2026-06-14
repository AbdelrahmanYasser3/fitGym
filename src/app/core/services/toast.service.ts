import { Injectable, signal } from '@angular/core';

export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  toasts = signal<ToastItem[]>([]);

  private add(message: string, type: ToastItem['type'] = 'info', duration = 3000) {
    const id = ++this.counter;
    const t: ToastItem = { id, message, type, duration };
    this.toasts.set([...this.toasts(), t]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(message: string) {
    this.add(message, 'success');
  }

  error(message: string) {
    this.add(message, 'error');
  }

  info(message: string) {
    this.add(message, 'info');
  }

  warning(message: string) {
    this.add(message, 'warning');
  }

  dismiss(id: number) {
    this.toasts.set(this.toasts().filter(t => t.id !== id));
  }
}

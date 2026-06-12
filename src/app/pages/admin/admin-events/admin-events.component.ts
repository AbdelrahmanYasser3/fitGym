import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../../core/services/event.service';
import { GymEvent } from '../../../core/models/event.model';

@Component({
  selector: 'app-admin-events',
  imports: [FormsModule],
  template: `
    <div>
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-white mb-1">Events Management</h1>
          <p class="text-muted text-sm">Create and manage gym events</p>
        </div>
        <button (click)="openAddModal()"
          class="px-5 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all flex items-center gap-2">
          <i class="fa-solid fa-plus"></i> Add Event
        </button>
      </div>

      <div class="glass rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Event</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Date</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Capacity</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Status</th>
                <th class="text-left px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (event of events(); track event.id) {
                <tr class="border-b border-border/50 hover:bg-surface/50 transition-colors">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <img [src]="event.image" [alt]="event.title" class="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p class="text-sm font-medium text-white">{{ event.title }}</p>
                        <p class="text-xs text-muted">{{ event.category }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-400">{{ event.date }}</td>
                  <td class="px-6 py-4 text-sm text-gray-400">{{ event.registered }}/{{ event.capacity }}</td>
                  <td class="px-6 py-4">
                    <span class="text-xs font-medium px-3 py-1 rounded-full"
                      [class]="event.status === 'available' ? 'bg-primary/10 text-primary' : 'bg-danger/10 text-danger'">
                      {{ event.status === 'available' ? 'Available' : 'Full' }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                      <button (click)="openEditModal(event)" class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                        <i class="fa-solid fa-pen text-xs"></i>
                      </button>
                      <button (click)="deleteEvent(event.id)" class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-gray-400 hover:text-danger transition-colors">
                        <i class="fa-solid fa-trash text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div class="glass rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-white">{{ editing() ? 'Edit Event' : 'Add New Event' }}</h2>
            <button (click)="showModal.set(false)" class="text-muted hover:text-white transition-colors"><i class="fa-solid fa-xmark text-lg"></i></button>
          </div>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Title</label>
              <input type="text" [(ngModel)]="form.title" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Description</label>
              <textarea [(ngModel)]="form.description" rows="3" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all resize-none"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Date</label>
                <input type="date" [(ngModel)]="form.date" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Time</label>
                <input type="text" [(ngModel)]="form.time" placeholder="09:00 AM" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Location</label>
                <input type="text" [(ngModel)]="form.location" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Capacity</label>
                <input type="number" [(ngModel)]="form.capacity" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Price ($)</label>
                <input type="number" [(ngModel)]="form.price" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <input type="text" [(ngModel)]="form.category" class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-white text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
            </div>
          </div>
          <div class="flex gap-3 mt-6">
            <button (click)="showModal.set(false)" class="flex-1 py-2.5 rounded-xl bg-surface border border-border text-gray-400 text-sm font-medium hover:text-white transition-colors">Cancel</button>
            <button (click)="save()" class="flex-1 py-2.5 rounded-xl gradient-primary text-black text-sm font-semibold hover:opacity-90 transition-all">{{ editing() ? 'Save' : 'Create' }}</button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminEventsComponent {
  private eventService = inject(EventService);
  events = this.eventService.allEvents;
  showModal = signal(false);
  editing = signal<GymEvent | null>(null);
  form: any = {};

  openAddModal(): void {
    this.editing.set(null);
    this.form = { title: '', description: '', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop', date: '', time: '', location: '', capacity: 0, registered: 0, status: 'available', category: '', price: 0 };
    this.showModal.set(true);
  }

  openEditModal(event: GymEvent): void {
    this.editing.set(event);
    this.form = { ...event };
    this.showModal.set(true);
  }

  save(): void {
    const ed = this.editing();
    if (ed) { this.eventService.updateEvent({ ...ed, ...this.form }); }
    else { this.eventService.addEvent(this.form); }
    this.showModal.set(false);
  }

  deleteEvent(id: number): void { this.eventService.deleteEvent(id); }
}

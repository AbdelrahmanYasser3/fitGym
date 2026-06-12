import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AiCoachService, AiPlanRequest } from '../../core/services/ai-coach.service';

@Component({
  selector: 'app-ai-coach',
  imports: [FormsModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
          <i class="fa-solid fa-robot"></i> AI-Powered
        </div>
        <h1 class="text-3xl sm:text-4xl font-bold text-white mb-2">AI Fitness Coach</h1>
        <p class="text-muted max-w-md mx-auto">Get a personalized workout and nutrition plan tailored to your body and goals</p>
      </div>

      @if (!plan()) {
        <!-- Form -->
        <div class="max-w-2xl mx-auto">
          <div class="glass rounded-2xl p-6 sm:p-8">
            <div class="grid sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Age</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-calendar"></i></span>
                  <input type="number" [(ngModel)]="form.age" placeholder="25"
                    class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-weight-scale"></i></span>
                  <input type="number" [(ngModel)]="form.weight" placeholder="75"
                    class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Height (cm)</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-ruler-vertical"></i></span>
                  <input type="number" [(ngModel)]="form.height" placeholder="178"
                    class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Goal</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-bullseye"></i></span>
                  <select [(ngModel)]="form.goal"
                    class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all appearance-none">
                    <option value="" disabled>Select goal</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="muscle-gain">Muscle Gain</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="endurance">Endurance</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="mt-5">
              <label class="block text-sm font-medium text-gray-300 mb-2">Activity Level</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><i class="fa-solid fa-person-running"></i></span>
                <select [(ngModel)]="form.activityLevel"
                  class="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all appearance-none">
                  <option value="" disabled>Select activity level</option>
                  <option value="sedentary">Sedentary (little or no exercise)</option>
                  <option value="light">Lightly Active (1–3 days/week)</option>
                  <option value="moderate">Moderately Active (3–5 days/week)</option>
                  <option value="active">Very Active (6–7 days/week)</option>
                  <option value="extreme">Extremely Active (athlete)</option>
                </select>
              </div>
            </div>

            <button (click)="generate()" [disabled]="isLoading()"
              class="w-full mt-8 py-3.5 rounded-xl gradient-primary text-black font-semibold hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              @if (isLoading()) {
                <div class="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                Generating your plan...
              } @else {
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                Generate My Plan
              }
            </button>
          </div>
        </div>
      } @else {
        <!-- Generated Plan -->
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold text-white">Your Personalized Plan</h2>
            <button (click)="reset()" class="px-4 py-2 rounded-xl bg-card border border-border text-sm text-gray-400 hover:text-primary hover:border-primary/30 transition-all flex items-center gap-2">
              <i class="fa-solid fa-rotate-left"></i> New Plan
            </button>
          </div>

          <!-- Summary -->
          <div class="glass rounded-2xl p-6">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                <i class="fa-solid fa-robot text-black"></i>
              </div>
              <p class="text-gray-300 leading-relaxed">{{ plan()!.summary }}</p>
            </div>
          </div>

          <!-- Nutrition Overview -->
          <div class="glass rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-plate-wheat text-primary"></i> Daily Nutrition Target
            </h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div class="text-center p-4 rounded-xl bg-surface">
                <p class="text-2xl font-bold text-orange-400">{{ plan()!.nutritionPlan.calories }}</p>
                <p class="text-xs text-muted mt-1">Calories</p>
              </div>
              <div class="text-center p-4 rounded-xl bg-surface">
                <p class="text-2xl font-bold text-red-400">{{ plan()!.nutritionPlan.protein }}g</p>
                <p class="text-xs text-muted mt-1">Protein</p>
              </div>
              <div class="text-center p-4 rounded-xl bg-surface">
                <p class="text-2xl font-bold text-yellow-400">{{ plan()!.nutritionPlan.carbs }}g</p>
                <p class="text-xs text-muted mt-1">Carbs</p>
              </div>
              <div class="text-center p-4 rounded-xl bg-surface">
                <p class="text-2xl font-bold text-blue-400">{{ plan()!.nutritionPlan.fats }}g</p>
                <p class="text-xs text-muted mt-1">Fats</p>
              </div>
            </div>
            <div class="space-y-2">
              @for (meal of plan()!.nutritionPlan.meals; track $index) {
                <div class="p-3 rounded-xl bg-surface text-sm text-gray-300">{{ meal }}</div>
              }
            </div>
          </div>

          <!-- Workout Plan -->
          <div class="glass rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-dumbbell text-primary"></i> Weekly Workout Plan
            </h3>
            <div class="space-y-4">
              @for (day of plan()!.workoutPlan; track day.day) {
                <div class="rounded-xl bg-surface overflow-hidden">
                  <div class="flex items-center justify-between p-4 cursor-pointer" (click)="toggleDay(day.day)">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <i class="fa-solid fa-calendar-day text-primary text-sm"></i>
                      </div>
                      <div>
                        <p class="text-sm font-semibold text-white">{{ day.day }}</p>
                        <p class="text-xs text-primary">{{ day.focus }}</p>
                      </div>
                    </div>
                    <i [class]="'fa-solid text-muted text-xs ' + (expandedDay() === day.day ? 'fa-chevron-up' : 'fa-chevron-down')"></i>
                  </div>
                  @if (expandedDay() === day.day) {
                    <div class="px-4 pb-4">
                      <div class="border-t border-border pt-3">
                        @for (ex of day.exercises; track ex.name) {
                          <div class="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0">
                            <span class="text-sm text-gray-300">{{ ex.name }}</span>
                            <div class="flex items-center gap-4 text-xs text-muted">
                              <span>{{ ex.sets }} sets</span>
                              <span>{{ ex.reps }}</span>
                              <span>{{ ex.rest }}</span>
                            </div>
                          </div>
                        }
                      </div>
                    </div>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Tips -->
          <div class="glass rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-lightbulb text-primary"></i> Pro Tips
            </h3>
            <div class="space-y-3">
              @for (tip of plan()!.tips; track $index) {
                <div class="flex items-start gap-3 p-3 rounded-xl bg-surface">
                  <i class="fa-solid fa-check-circle text-primary mt-0.5"></i>
                  <span class="text-sm text-gray-300">{{ tip }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class AiCoachComponent {
  private aiService = inject(AiCoachService);

  isLoading = this.aiService.isLoading;
  plan = this.aiService.generatedPlan;
  expandedDay = signal<string>('Monday');

  form: AiPlanRequest = {
    age: 0,
    weight: 0,
    height: 0,
    goal: '',
    activityLevel: '',
  };

  async generate(): Promise<void> {
    if (!this.form.age || !this.form.weight || !this.form.height || !this.form.goal || !this.form.activityLevel) return;
    await this.aiService.generatePlan(this.form);
  }

  toggleDay(day: string): void {
    this.expandedDay.set(this.expandedDay() === day ? '' : day);
  }

  reset(): void {
    this.aiService.clearPlan();
  }
}

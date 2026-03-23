import { Injectable, signal } from '@angular/core';

export interface AiPlanRequest {
  age: number;
  weight: number;
  height: number;
  goal: string;
  activityLevel: string;
}

export interface AiPlan {
  summary: string;
  workoutPlan: WorkoutDay[];
  nutritionPlan: NutritionDay;
  tips: string[];
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface NutritionDay {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  meals: string[];
}

@Injectable({ providedIn: 'root' })
export class AiCoachService {
  private loading = signal(false);
  private plan = signal<AiPlan | null>(null);

  isLoading = this.loading.asReadonly();
  generatedPlan = this.plan.asReadonly();

  async generatePlan(request: AiPlanRequest): Promise<AiPlan> {
    this.loading.set(true);
    this.plan.set(null);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    const isWeightLoss = request.goal === 'weight-loss';
    const isMuscleGain = request.goal === 'muscle-gain';

    const baseCalories = request.weight * (isWeightLoss ? 24 : isMuscleGain ? 32 : 28);

    const plan: AiPlan = {
      summary: `Based on your profile (${request.age}yo, ${request.weight}kg, ${request.height}cm), here's your personalized ${request.goal.replace('-', ' ')} plan tailored for a ${request.activityLevel} activity level.`,
      workoutPlan: [
        {
          day: 'Monday', focus: 'Upper Body Push',
          exercises: [
            { name: 'Bench Press', sets: 4, reps: '8-10', rest: '90s' },
            { name: 'Overhead Press', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Tricep Dips', sets: 3, reps: '12-15', rest: '45s' },
          ]
        },
        {
          day: 'Tuesday', focus: 'Lower Body',
          exercises: [
            { name: 'Barbell Squats', sets: 4, reps: '6-8', rest: '120s' },
            { name: 'Romanian Deadlifts', sets: 3, reps: '10-12', rest: '90s' },
            { name: 'Leg Press', sets: 3, reps: '12-15', rest: '60s' },
            { name: 'Calf Raises', sets: 4, reps: '15-20', rest: '45s' },
          ]
        },
        {
          day: 'Wednesday', focus: 'Active Recovery',
          exercises: [
            { name: 'Light Cardio (Walk/Cycle)', sets: 1, reps: '30 min', rest: '-' },
            { name: 'Stretching & Mobility', sets: 1, reps: '20 min', rest: '-' },
            { name: 'Foam Rolling', sets: 1, reps: '15 min', rest: '-' },
          ]
        },
        {
          day: 'Thursday', focus: 'Upper Body Pull',
          exercises: [
            { name: 'Pull-ups / Lat Pulldown', sets: 4, reps: '8-10', rest: '90s' },
            { name: 'Barbell Rows', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Face Pulls', sets: 3, reps: '15-20', rest: '45s' },
            { name: 'Bicep Curls', sets: 3, reps: '12-15', rest: '45s' },
          ]
        },
        {
          day: 'Friday', focus: 'Full Body & Core',
          exercises: [
            { name: 'Deadlifts', sets: 4, reps: '5-6', rest: '120s' },
            { name: 'Dumbbell Lunges', sets: 3, reps: '10 each', rest: '60s' },
            { name: 'Plank Variations', sets: 3, reps: '45-60s', rest: '30s' },
            { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', rest: '45s' },
          ]
        },
      ],
      nutritionPlan: {
        calories: Math.round(baseCalories),
        protein: Math.round(request.weight * (isMuscleGain ? 2.2 : 1.8)),
        carbs: Math.round(baseCalories * (isWeightLoss ? 0.3 : 0.4) / 4),
        fats: Math.round(baseCalories * 0.25 / 9),
        meals: [
          '🌅 Breakfast: Egg white omelette with oats and berries',
          '🥗 Snack: Greek yogurt with almonds',
          '🍗 Lunch: Grilled chicken with brown rice and veggies',
          '🍌 Pre-Workout: Banana with peanut butter',
          '🥩 Dinner: Salmon with sweet potato and salad',
          '🥛 Post-Workout: Whey protein shake with banana',
        ]
      },
      tips: [
        'Stay hydrated — aim for 3-4 liters of water daily',
        'Sleep 7-9 hours for optimal recovery and muscle growth',
        'Track your progress weekly with photos and measurements',
        'Increase weights progressively (2-5% every 1-2 weeks)',
        'Take rest days seriously — recovery is when muscles grow',
      ]
    };

    this.plan.set(plan);
    this.loading.set(false);
    return plan;
  }

  clearPlan(): void {
    this.plan.set(null);
  }
}

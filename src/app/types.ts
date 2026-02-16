export interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'sports';
  muscleGroup: string;
  description: string;
  sets?: number;
  reps?: string;
  duration?: number; // minutes
}

export interface WorkoutLog {
  id: string;
  date: string;
  exercises: {
    exerciseId: string;
    exerciseName: string;
    sets: number;
    reps: number;
    weight?: number;
    duration?: number;
  }[];
  totalDuration: number; // minutes
  caloriesBurned: number;
  notes?: string;
}

export interface UserStats {
  totalWorkouts: number;
  totalDuration: number; // minutes
  totalCalories: number;
  weeklyGoal: number; // workouts per week
  currentStreak: number; // days
}

import { WorkoutLog, UserStats } from '../types';

const WORKOUTS_KEY = 'fitness-app-workouts';
const STATS_KEY = 'fitness-app-stats';

export const storage = {
  getWorkouts: (): WorkoutLog[] => {
    try {
      const data = localStorage.getItem(WORKOUTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveWorkout: (workout: WorkoutLog): void => {
    const workouts = storage.getWorkouts();
    workouts.unshift(workout);
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
    
    // Update stats
    const stats = storage.getStats();
    stats.totalWorkouts += 1;
    stats.totalDuration += workout.totalDuration;
    stats.totalCalories += workout.caloriesBurned;
    storage.saveStats(stats);
  },

  deleteWorkout: (id: string): void => {
    const workouts = storage.getWorkouts();
    const workout = workouts.find(w => w.id === id);
    const filtered = workouts.filter(w => w.id !== id);
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(filtered));
    
    // Update stats
    if (workout) {
      const stats = storage.getStats();
      stats.totalWorkouts = Math.max(0, stats.totalWorkouts - 1);
      stats.totalDuration = Math.max(0, stats.totalDuration - workout.totalDuration);
      stats.totalCalories = Math.max(0, stats.totalCalories - workout.caloriesBurned);
      storage.saveStats(stats);
    }
  },

  getStats: (): UserStats => {
    try {
      const data = localStorage.getItem(STATS_KEY);
      return data ? JSON.parse(data) : {
        totalWorkouts: 0,
        totalDuration: 0,
        totalCalories: 0,
        weeklyGoal: 3,
        currentStreak: 0,
      };
    } catch {
      return {
        totalWorkouts: 0,
        totalDuration: 0,
        totalCalories: 0,
        weeklyGoal: 3,
        currentStreak: 0,
      };
    }
  },

  saveStats: (stats: UserStats): void => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  },

  calculateStreak: (): number => {
    const workouts = storage.getWorkouts();
    if (workouts.length === 0) return 0;

    const sortedDates = workouts
      .map(w => new Date(w.date).toDateString())
      .filter((date, index, self) => self.indexOf(date) === index)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < sortedDates.length; i++) {
      const workoutDate = new Date(sortedDates[i]);
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      
      if (workoutDate.toDateString() === expectedDate.toDateString()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  },
};

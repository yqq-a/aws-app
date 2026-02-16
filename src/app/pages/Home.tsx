import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Play, Flame, Target, TrendingUp, Award } from 'lucide-react';
import { storage } from '../utils/storage';
import { UserStats, WorkoutLog } from '../types';

export function Home() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<WorkoutLog[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const loadedStats = storage.getStats();
    setStats(loadedStats);
    setRecentWorkouts(storage.getWorkouts().slice(0, 3));
    setStreak(storage.calculateStreak());
  }, []);

  const workoutsThisWeek = recentWorkouts.filter(workout => {
    const workoutDate = new Date(workout.date);
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    return workoutDate >= weekAgo;
  }).length;

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-600 text-white px-6 pt-12 pb-8 rounded-b-3xl">
        <h1 className="text-3xl mb-2">健身追踪</h1>
        <p className="text-blue-100">坚持锻炼，成就更好的自己</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Quick Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{streak}</p>
                <p className="text-xs text-gray-500">连续天数</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{workoutsThisWeek}/{stats?.weeklyGoal || 3}</p>
                <p className="text-xs text-gray-500">本周目标</p>
              </div>
            </div>
          </div>
        </div>

        {/* Start Workout Button */}
        <Link
          to="/exercises"
          className="flex items-center justify-center gap-3 bg-blue-600 text-white rounded-2xl py-4 mb-6 shadow-lg hover:bg-blue-700 transition-colors"
        >
          <Play className="w-6 h-6 fill-current" />
          <span className="text-lg font-semibold">开始锻炼</span>
        </Link>

        {/* Overview Stats */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            总体统计
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{stats?.totalWorkouts || 0}</p>
              <p className="text-xs text-gray-500 mt-1">总锻炼次数</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{Math.round((stats?.totalDuration || 0) / 60)}h</p>
              <p className="text-xs text-gray-500 mt-1">总时长</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{stats?.totalCalories || 0}</p>
              <p className="text-xs text-gray-500 mt-1">消耗卡路里</p>
            </div>
          </div>
        </div>

        {/* Recent Workouts */}
        {recentWorkouts.length > 0 && (
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                最近锻炼
              </h2>
              <Link to="/workouts" className="text-sm text-blue-600">
                查看全部
              </Link>
            </div>
            <div className="space-y-3">
              {recentWorkouts.map((workout) => (
                <div key={workout.id} className="flex items-center gap-3 py-2 border-b last:border-b-0">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Dumbbell className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      {workout.exercises.length} 个动作
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(workout.date).toLocaleDateString('zh-CN', {
                        month: 'short',
                        day: 'numeric',
                      })} · {workout.totalDuration} 分钟
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium text-orange-600">
                      {workout.caloriesBurned} 卡
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {recentWorkouts.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Dumbbell className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">开始你的健身之旅</h3>
            <p className="text-gray-500 mb-4">记录你的第一次锻炼</p>
            <Link
              to="/exercises"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              开始锻炼
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function Dumbbell({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.4 14.4 9.6 9.6" />
      <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
      <path d="m21.5 21.5-1.4-1.4" />
      <path d="M3.9 3.9 2.5 2.5" />
      <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
    </svg>
  );
}

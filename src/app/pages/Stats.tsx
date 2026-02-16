import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { storage } from '../utils/storage';
import { WorkoutLog, UserStats } from '../types';
import { TrendingUp, Calendar, Flame, Clock } from 'lucide-react';

export function Stats() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [workouts, setWorkouts] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    setStats(storage.getStats());
    setWorkouts(storage.getWorkouts());
  }, []);

  // Weekly workout data
  const getWeeklyData = () => {
    const today = new Date();
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map((date) => {
      const dayWorkouts = workouts.filter((w) => w.date.split('T')[0] === date);
      const totalDuration = dayWorkouts.reduce((sum, w) => sum + w.totalDuration, 0);
      const totalCalories = dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);

      return {
        date: new Date(date).toLocaleDateString('zh-CN', { weekday: 'short' }),
        duration: totalDuration,
        calories: totalCalories,
        workouts: dayWorkouts.length,
      };
    });
  };

  // Monthly trend data
  const getMonthlyData = () => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      return date.toISOString().split('T')[0];
    });

    const weeklyGroups = [];
    for (let i = 0; i < 30; i += 7) {
      const weekDates = last30Days.slice(i, i + 7);
      const weekWorkouts = workouts.filter((w) =>
        weekDates.includes(w.date.split('T')[0])
      );
      
      weeklyGroups.push({
        week: `第${Math.floor(i / 7) + 1}周`,
        workouts: weekWorkouts.length,
        duration: weekWorkouts.reduce((sum, w) => sum + w.totalDuration, 0),
      });
    }

    return weeklyGroups;
  };

  const weeklyData = getWeeklyData();
  const monthlyData = getMonthlyData();
  const totalHours = Math.floor((stats?.totalDuration || 0) / 60);
  const totalMinutes = (stats?.totalDuration || 0) % 60;

  return (
    <div className="min-h-full bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-500 text-white px-6 pt-12 pb-8 rounded-b-3xl">
        <h1 className="text-2xl font-bold mb-2">统计分析</h1>
        <p className="text-blue-100">追踪你的健身进度</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Overview Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold">{stats?.totalWorkouts || 0}</p>
            <p className="text-sm text-gray-500">总锻炼次数</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <p className="text-2xl font-bold">
              {totalHours > 0 ? `${totalHours}h ${totalMinutes}m` : `${totalMinutes}m`}
            </p>
            <p className="text-sm text-gray-500">总锻炼时长</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <p className="text-2xl font-bold">{stats?.totalCalories || 0}</p>
            <p className="text-sm text-gray-500">消耗卡路里</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold">{storage.calculateStreak()}</p>
            <p className="text-sm text-gray-500">连续天数</p>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">近7天活动</h2>
          {weeklyData.some(d => d.duration > 0) ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`${value} 分钟`, '时长']}
                />
                <Bar dataKey="duration" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
        </div>

        {/* Monthly Trend Chart */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">月度趋势</h2>
          {monthlyData.some(d => d.workouts > 0) ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="week"
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`${value} 次`, '锻炼']}
                />
                <Line
                  type="monotone"
                  dataKey="workouts"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
        </div>

        {/* Weekly Goal Progress */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">本周目标</h2>
            <span className="text-sm text-gray-500">
              {weeklyData.filter(d => d.workouts > 0).length} / {stats?.weeklyGoal || 3} 次
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-blue-400 h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(
                  100,
                  (weeklyData.filter(d => d.workouts > 0).length / (stats?.weeklyGoal || 3)) * 100
                )}%`,
              }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {weeklyData.filter(d => d.workouts > 0).length >= (stats?.weeklyGoal || 3)
              ? '🎉 太棒了！你已完成本周目标'
              : `还需 ${(stats?.weeklyGoal || 3) - weeklyData.filter(d => d.workouts > 0).length} 次锻炼完成目标`}
          </p>
        </div>
      </div>
    </div>
  );
}

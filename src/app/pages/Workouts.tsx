import { useState, useEffect } from 'react';
import { WorkoutLog } from '../types';
import { storage } from '../utils/storage';
import { Calendar, Clock, Flame, Trash2, StickyNote } from 'lucide-react';

export function Workouts() {
  const [workouts, setWorkouts] = useState<WorkoutLog[]>([]);
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutLog | null>(null);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = () => {
    setWorkouts(storage.getWorkouts());
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条锻炼记录吗？')) {
      storage.deleteWorkout(id);
      loadWorkouts();
      if (selectedWorkout?.id === id) {
        setSelectedWorkout(null);
      }
    }
  };

  const groupedWorkouts = workouts.reduce((acc, workout) => {
    const date = new Date(workout.date).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(workout);
    return acc;
  }, {} as Record<string, WorkoutLog[]>);

  return (
    <div className="min-h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-6 pt-12 pb-6">
          <h1 className="text-2xl font-bold">锻炼记录</h1>
          <p className="text-gray-600 mt-1">共 {workouts.length} 次锻炼</p>
        </div>
      </div>

      {/* Workout List */}
      <div className="px-6 py-4">
        {Object.keys(groupedWorkouts).length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">暂无锻炼记录</h3>
            <p className="text-gray-500">开始锻炼并记录你的进步</p>
          </div>
        ) : (
          Object.entries(groupedWorkouts).map(([date, dayWorkouts]) => (
            <div key={date} className="mb-6">
              <h2 className="text-sm font-medium text-gray-500 mb-3 px-2">{date}</h2>
              <div className="space-y-3">
                {dayWorkouts.map((workout) => (
                  <div
                    key={workout.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden"
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">
                            {new Date(workout.date).toLocaleTimeString('zh-CN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {workout.totalDuration} 分钟
                            </span>
                            <span className="flex items-center gap-1">
                              <Flame className="w-4 h-4 text-orange-500" />
                              {workout.caloriesBurned} 卡
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(workout.id)}
                          className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        {workout.exercises.map((exercise, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg"
                          >
                            <span className="font-medium">{exercise.exerciseName}</span>
                            <span className="text-sm text-gray-600">
                              {exercise.sets ? (
                                <>
                                  {exercise.sets} × {exercise.reps}
                                  {exercise.weight && ` @ ${exercise.weight}kg`}
                                </>
                              ) : (
                                `${exercise.duration} 分钟`
                              )}
                            </span>
                          </div>
                        ))}
                      </div>

                      {workout.notes && (
                        <div className="mt-3 pt-3 border-t">
                          <div className="flex items-start gap-2 text-sm">
                            <StickyNote className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                            <p className="text-gray-600">{workout.notes}</p>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => setSelectedWorkout(workout)}
                        className="mt-3 text-sm text-blue-600 hover:text-blue-700"
                      >
                        查看详情
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Workout Detail Modal */}
      {selectedWorkout && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center"
          onClick={() => setSelectedWorkout(null)}
        >
          <div
            className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b px-6 py-4">
              <h2 className="text-xl font-semibold">锻炼详情</h2>
              <p className="text-sm text-gray-600 mt-1">
                {new Date(selectedWorkout.date).toLocaleString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-blue-600 mb-1">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm">时长</span>
                  </div>
                  <p className="text-2xl font-bold">{selectedWorkout.totalDuration} 分钟</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-orange-600 mb-1">
                    <Flame className="w-5 h-5" />
                    <span className="text-sm">消耗</span>
                  </div>
                  <p className="text-2xl font-bold">{selectedWorkout.caloriesBurned} 卡</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">锻炼动作</h3>
                <div className="space-y-2">
                  {selectedWorkout.exercises.map((exercise, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{exercise.exerciseName}</span>
                      </div>
                      {exercise.sets ? (
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>组数: {exercise.sets}</p>
                          <p>次数: {exercise.reps}</p>
                          {exercise.weight && <p>重量: {exercise.weight} kg</p>}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-600">
                          <p>时长: {exercise.duration} 分钟</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {selectedWorkout.notes && (
                <div>
                  <h3 className="font-semibold mb-2">备注</h3>
                  <p className="text-gray-700 bg-gray-50 rounded-lg p-3">{selectedWorkout.notes}</p>
                </div>
              )}

              <button
                onClick={() => setSelectedWorkout(null)}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

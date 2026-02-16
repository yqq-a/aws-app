import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Exercise, WorkoutLog } from '../types';
import { X, Plus, Minus } from 'lucide-react';
import { storage } from '../utils/storage';

interface AddWorkoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  exercise: Exercise;
}

export function AddWorkoutDialog({ isOpen, onClose, exercise }: AddWorkoutDialogProps) {
  const navigate = useNavigate();
  const [sets, setSets] = useState(exercise.sets || 3);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState<number | undefined>(undefined);
  const [duration, setDuration] = useState(exercise.duration || 30);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const workout: WorkoutLog = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      exercises: [
        {
          exerciseId: exercise.id,
          exerciseName: exercise.name,
          sets,
          reps,
          weight,
          duration,
        },
      ],
      totalDuration: duration,
      caloriesBurned: Math.round(duration * 5), // Simple estimation
      notes,
    };

    storage.saveWorkout(workout);
    onClose();
    navigate('/workouts');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">记录锻炼</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">{exercise.name}</h3>
            <p className="text-sm text-gray-600">{exercise.muscleGroup}</p>
          </div>

          {exercise.category === 'strength' ? (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">组数</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSets(Math.max(1, sets - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    value={sets}
                    onChange={(e) => setSets(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 text-center text-xl font-semibold py-2 border rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setSets(sets + 1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">每组次数</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReps(Math.max(1, reps - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    value={reps}
                    onChange={(e) => setReps(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 text-center text-xl font-semibold py-2 border rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setReps(reps + 1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">重量（kg）- 可选</label>
                <input
                  type="number"
                  value={weight || ''}
                  onChange={(e) => setWeight(e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="输入重量"
                  className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">时长（分钟）</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDuration(Math.max(1, duration - 5))}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 text-center text-xl font-semibold py-2 border rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setDuration(duration + 5)}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">备注（可选）</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="记录你的感受或注意事项..."
              rows={3}
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

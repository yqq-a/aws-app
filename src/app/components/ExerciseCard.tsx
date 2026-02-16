import { useState } from 'react';
import { Exercise } from '../types';
import { ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { AddWorkoutDialog } from './AddWorkoutDialog';

interface ExerciseCardProps {
  exercise: Exercise;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);

  const getCategoryColor = (category: Exercise['category']) => {
    switch (category) {
      case 'strength':
        return 'bg-blue-100 text-blue-700';
      case 'cardio':
        return 'bg-red-100 text-red-700';
      case 'flexibility':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryLabel = (category: Exercise['category']) => {
    switch (category) {
      case 'strength':
        return '力量';
      case 'cardio':
        return '有氧';
      case 'flexibility':
        return '柔韧';
      default:
        return '其他';
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">{exercise.name}</h3>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(exercise.category)}`}>
                  {getCategoryLabel(exercise.category)}
                </span>
                <span className="text-sm text-gray-500">{exercise.muscleGroup}</span>
              </div>
            </div>
            <button
              onClick={() => setShowAddDialog(true)}
              className="ml-2 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors flex-shrink-0"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {exercise.sets && exercise.reps && (
            <div className="text-sm text-gray-600 mb-2">
              建议：{exercise.sets} 组 × {exercise.reps} 次
            </div>
          )}

          {exercise.duration && (
            <div className="text-sm text-gray-600 mb-2">
              建议时长：{exercise.duration} 分钟
            </div>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
          >
            {isExpanded ? (
              <>
                收起 <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                查看详情 <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>

          {isExpanded && (
            <div className="mt-3 pt-3 border-t">
              <p className="text-sm text-gray-700">{exercise.description}</p>
            </div>
          )}
        </div>
      </div>

      <AddWorkoutDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        exercise={exercise}
      />
    </>
  );
}

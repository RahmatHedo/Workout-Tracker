import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useWorkoutStore = create(
  persist(
    (set) => ({
      exercises: [
        { id: '1', name: 'Bench Press', category: 'Chest' },
        { id: '2', name: 'Squat', category: 'Legs' },
        { id: '3', name: 'Deadlift', category: 'Back' },
        { id: '4', name: 'Overhead Press', category: 'Shoulders' },
      ],
      workouts: {}, // { exerciseId: { date: [ { id, weight, reps, completed } ] } }
      
      addSet: (exerciseId, date, weight, reps) => set((state) => {
        const newWorkouts = { ...state.workouts };
        if (!newWorkouts[exerciseId]) newWorkouts[exerciseId] = {};
        if (!newWorkouts[exerciseId][date]) newWorkouts[exerciseId][date] = [];
        
        newWorkouts[exerciseId][date].push({
          id: Date.now().toString(),
          weight: parseFloat(weight) || 0,
          reps: parseInt(reps, 10) || 0,
          completed: false,
        });
        
        return { workouts: newWorkouts };
      }),
      
      updateSet: (exerciseId, date, setId, field, value) => set((state) => {
        const newWorkouts = { ...state.workouts };
        const sets = newWorkouts[exerciseId]?.[date] || [];
        const setIndex = sets.findIndex(s => s.id === setId);
        
        if (setIndex !== -1) {
          sets[setIndex] = { ...sets[setIndex], [field]: value };
        }
        
        return { workouts: newWorkouts };
      }),
      
      removeSet: (exerciseId, date, setId) => set((state) => {
        const newWorkouts = { ...state.workouts };
        if (newWorkouts[exerciseId]?.[date]) {
          newWorkouts[exerciseId][date] = newWorkouts[exerciseId][date].filter(s => s.id !== setId);
        }
        return { workouts: newWorkouts };
      }),
      
      addExercise: (name, category) => set((state) => ({
        exercises: [...state.exercises, { id: Date.now().toString(), name, category }]
      })),
    }),
    {
      name: 'workout-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

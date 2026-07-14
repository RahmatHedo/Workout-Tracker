import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { Check, Trash2, Plus } from 'lucide-react-native';

export default function WorkoutScreen({ route }) {
  const { exercise } = route.params;
  const today = new Date().toISOString().split('T')[0];
  
  const workouts = useWorkoutStore((state) => state.workouts);
  const addSet = useWorkoutStore((state) => state.addSet);
  const updateSet = useWorkoutStore((state) => state.updateSet);
  const removeSet = useWorkoutStore((state) => state.removeSet);
  
  const sets = workouts[exercise.id]?.[today] || [];

  // Create initial set if empty
  useEffect(() => {
    if (sets.length === 0) {
      addSet(exercise.id, today, '', '');
    }
  }, []);

  const renderSet = ({ item, index }) => (
    <View className="flex-row items-center bg-card p-3 rounded-lg mb-3 border border-border">
      <View className="w-12 items-center">
        <Text className="text-textSecondary font-bold">{index + 1}</Text>
      </View>
      
      <TextInput
        className="flex-1 bg-background text-text px-4 py-3 rounded-md mx-2 text-center text-lg font-semibold border border-border"
        placeholder="kg"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={item.weight ? item.weight.toString() : ''}
        onChangeText={(text) => updateSet(exercise.id, today, item.id, 'weight', text)}
      />
      
      <TextInput
        className="flex-1 bg-background text-text px-4 py-3 rounded-md mx-2 text-center text-lg font-semibold border border-border"
        placeholder="reps"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={item.reps ? item.reps.toString() : ''}
        onChangeText={(text) => updateSet(exercise.id, today, item.id, 'reps', text)}
      />

      <TouchableOpacity 
        className={`w-12 h-12 rounded-md items-center justify-center ml-2 ${item.completed ? 'bg-green-500' : 'bg-border'}`}
        onPress={() => updateSet(exercise.id, today, item.id, 'completed', !item.completed)}
      >
        <Check color={item.completed ? '#FFF' : '#666'} size={20} />
      </TouchableOpacity>

      <TouchableOpacity 
        className="w-10 h-12 items-center justify-center ml-2"
        onPress={() => removeSet(exercise.id, today, item.id)}
      >
        <Trash2 color="#EF4444" size={20} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="px-5 pt-6 flex-1">
          <Text className="text-3xl font-bold text-text mb-1">{exercise.name}</Text>
          <Text className="text-textSecondary mb-6">{today}</Text>

          {/* Table Header */}
          <View className="flex-row px-3 mb-3">
            <Text className="w-12 text-center text-textSecondary font-bold text-xs uppercase">Set</Text>
            <Text className="flex-1 text-center text-textSecondary font-bold text-xs uppercase mx-2">Beban (kg)</Text>
            <Text className="flex-1 text-center text-textSecondary font-bold text-xs uppercase mx-2">Repetisi</Text>
            <Text className="w-24 text-center text-textSecondary font-bold text-xs uppercase ml-2">Status</Text>
          </View>

          <FlatList
            data={sets}
            keyExtractor={(item) => item.id}
            renderItem={renderSet}
            showsVerticalScrollIndicator={false}
          />

          <TouchableOpacity 
            className="bg-primary/20 p-4 rounded-lg items-center flex-row justify-center mt-4 mb-8 border border-primary/30"
            onPress={() => addSet(exercise.id, today, '', '')}
          >
            <Plus color="#3B82F6" size={20} className="mr-2" />
            <Text className="text-primary font-bold text-lg">Tambah Set</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import React from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { Dumbbell, Plus } from 'lucide-react-native';

export default function HomeScreen({ navigation }) {
  const exercises = useWorkoutStore((state) => state.exercises);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      className="bg-card p-4 rounded-xl mb-3 flex-row items-center border border-border"
      onPress={() => navigation.navigate('Workout', { exercise: item })}
    >
      <View className="bg-primary/20 p-3 rounded-lg mr-4">
        <Dumbbell color="#3B82F6" size={24} />
      </View>
      <View className="flex-1">
        <Text className="text-text text-lg font-bold">{item.name}</Text>
        <Text className="text-textSecondary">{item.category}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-5 pt-8 pb-4">
        <Text className="text-3xl font-extrabold text-text mb-1">Gym Tracker</Text>
        <Text className="text-textSecondary mb-6">Pilih latihanmu hari ini</Text>

        <FlatList
          data={exercises}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>

      <TouchableOpacity 
        className="absolute bottom-8 right-6 bg-primary w-14 h-14 rounded-full items-center justify-center shadow-lg"
      >
        <Plus color="#FFFFFF" size={30} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

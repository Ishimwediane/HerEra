import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Activity, Thermometer, MessageSquare } from 'lucide-react-native';
import Card from '../components/Card';

export default function TrackScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [energy, setEnergy] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [desire, setDesire] = useState<string | null>(null);
  
  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '😠', label: 'Angry' },
    { emoji: '😫', label: 'Tired' },
  ];

  const symptoms = [
    'Cramps', 'Headache', 'Bloating', 
    'Breast tenderness', 'Skin changes', 'Backache', 
    'Nausea', 'Cravings'
  ];

  const desireLevels = [
    { label: 'Calm', description: 'Low energy/desire', color: '#E9D5FF' },
    { label: 'Normal', description: 'Moderate energy', color: '#FBCFE8' },
    { label: 'High', description: 'Strong feelings', color: '#F472B6' },
  ];

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-3xl font-bold text-text">Track Today</Text>
          <Text className="text-muted text-sm">How is your body feeling today, Sarah?</Text>
        </View>

        {/* Mood */}
        <Card className="mb-4">
          <View className="flex-row items-center mb-4">
            <Heart size={18} color="#F472B6" />
            <Text className="text-lg font-bold text-text ml-2">Mood</Text>
          </View>
          <View className="flex-row justify-between flex-wrap">
            {moods.map(mood => (
              <TouchableOpacity
                key={mood.label}
                className={`items-center p-3 rounded-2xl border ${selectedMood === mood.label ? 'bg-primary-light border-primary' : 'bg-white border-gray-100'}`}
                onPress={() => setSelectedMood(mood.label)}
              >
                <Text className="text-3xl mb-1">{mood.emoji}</Text>
                <Text className={`text-[10px] font-bold ${selectedMood === mood.label ? 'text-primary' : 'text-muted'}`}>
                  {mood.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Desire & Energy - Non-shameful */}
        <Card className="mb-4">
          <View className="flex-row items-center mb-4">
            <Activity size={18} color="#C084FC" />
            <Text className="text-lg font-bold text-text ml-2">Energy & Desire</Text>
          </View>
          <Text className="text-xs text-muted mb-4">It is normal for your desire to change throughout your cycle.</Text>
          <View className="space-y-2">
            {desireLevels.map((level) => (
              <TouchableOpacity
                key={level.label}
                onPress={() => setDesire(level.label)}
                className={`flex-row items-center p-4 rounded-2xl border ${
                  desire === level.label ? 'bg-secondary-light border-secondary' : 'bg-gray-50 border-transparent'
                }`}
              >
                <View className="w-4 h-4 rounded-full border-2 border-secondary items-center justify-center mr-3">
                  {desire === level.label && <View className="w-2 h-2 rounded-full bg-secondary" />}
                </View>
                <View>
                  <Text className={`font-bold ${desire === level.label ? 'text-secondary' : 'text-text'}`}>{level.label}</Text>
                  <Text className="text-[10px] text-muted">{level.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Symptoms */}
        <Card className="mb-4">
          <View className="flex-row items-center mb-4">
            <Thermometer size={18} color="#FB923C" />
            <Text className="text-lg font-bold text-text ml-2">Symptoms</Text>
          </View>
          <View className="flex-row flex-wrap">
            {symptoms.map(symptom => (
              <TouchableOpacity
                key={symptom}
                className={`mr-2 mb-2 px-4 py-2 rounded-full border ${selectedSymptoms.includes(symptom) ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
                onPress={() => toggleSymptom(symptom)}
              >
                <Text className={`text-xs font-medium ${selectedSymptoms.includes(symptom) ? 'text-white' : 'text-text'}`}>
                  {symptom}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Notes */}
        <Card className="mb-6">
          <View className="flex-row items-center mb-4">
            <MessageSquare size={18} color="#3B82F6" />
            <Text className="text-lg font-bold text-text ml-2">Personal Notes</Text>
          </View>
          <TextInput 
            className="bg-gray-50 rounded-2xl p-4 text-text min-h-[120px] text-[15px]"
            placeholder="Write down any questions for your Big Sister..."
            placeholderTextColor="#9CA3AF"
            multiline
            textAlignVertical="top"
          />
        </Card>

        <TouchableOpacity className="bg-primary rounded-full py-5 items-center mb-10 shadow-lg">
          <Text className="text-white font-bold text-lg">Save Today's Log</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}


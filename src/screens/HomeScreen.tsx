import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sparkles, Calendar as CalendarIcon, Activity, Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [mode, setMode] = useState<'Avoid Pregnancy' | 'Try for Baby'>('Avoid Pregnancy');

  const days = [
    { date: 12, day: 'Mon', status: 'period' },
    { date: 13, day: 'Tue', status: 'period' },
    { date: 14, day: 'Wed', status: 'period' },
    { date: 15, day: 'Thu', status: 'safe' },
    { date: 16, day: 'Fri', status: 'safe' },
    { date: 17, day: 'Sat', status: 'safe' },
    { date: 18, day: 'Sun', status: 'fertile' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-muted text-sm font-medium">Good morning,</Text>
            <Text className="text-3xl font-bold text-text">Sarah</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-12 h-12 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-lg">S</Text>
          </TouchableOpacity>
        </View>

        {/* Mode Toggle */}
        <View className="flex-row bg-white rounded-full p-1 shadow-sm mb-6">
          <TouchableOpacity 
            className={`flex-1 py-2 rounded-full items-center ${mode === 'Avoid Pregnancy' ? 'bg-primary' : 'bg-transparent'}`}
            onPress={() => setMode('Avoid Pregnancy')}
          >
            <Text className={`font-semibold ${mode === 'Avoid Pregnancy' ? 'text-white' : 'text-muted'}`}>
              Avoid Pregnancy
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className={`flex-1 py-2 rounded-full items-center ${mode === 'Try for Baby' ? 'bg-primary' : 'bg-transparent'}`}
            onPress={() => setMode('Try for Baby')}
          >
            <Text className={`font-semibold ${mode === 'Try for Baby' ? 'text-white' : 'text-muted'}`}>
              Try for Baby
            </Text>
          </TouchableOpacity>
        </View>

        {/* Daily Insight */}
        <Card className="mb-6 bg-white">
          <View className="flex-row items-center mb-2">
            <Sparkles color="#F472B6" size={20} />
            <Text className="font-semibold text-lg ml-2 text-text">Daily Insight</Text>
          </View>
          <Text className="text-text leading-5">
            You are currently in your <Text className="font-bold">menstrual phase</Text>. You may feel lower energy than usual. Rest if you need to!
          </Text>
        </Card>

        {/* Mini Calendar */}
        <View className="mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-text">This Week</Text>
            <CalendarIcon color="#9CA3AF" size={20} />
          </View>
          
          <View className="flex-row justify-between mb-4">
            {days.map((d, i) => {
              let bgClass = "bg-white";
              let textClass = "text-text";
              if (d.status === 'period') {
                bgClass = "bg-primary";
                textClass = "text-white";
              } else if (d.status === 'fertile') {
                bgClass = "bg-secondary";
                textClass = "text-white";
              } else if (d.status === 'ovulation') {
                bgClass = "bg-accent";
                textClass = "text-white";
              }

              return (
                <View key={i} className="items-center">
                  <Text className="text-xs text-muted mb-2">{d.day}</Text>
                  <View className={`w-10 h-10 rounded-full items-center justify-center ${bgClass} shadow-sm`}>
                    <Text className={`font-semibold ${textClass}`}>{d.date}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Legend */}
          <View className="flex-row justify-center space-x-4">
            <View className="flex-row items-center">
              <View className="w-3 h-3 rounded-full bg-primary mr-2" />
              <Text className="text-sm text-text">Period</Text>
            </View>
            <View className="flex-row items-center ml-4">
              <View className="w-3 h-3 rounded-full bg-accent mr-2" />
              <Text className="text-sm text-text">Ovulation</Text>
            </View>
            <View className="flex-row items-center ml-4">
              <View className="w-3 h-3 rounded-full bg-secondary mr-2" />
              <Text className="text-sm text-text">Fertile</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-text mb-4">Quick Actions</Text>
          <View className="flex-row justify-between">
            <TouchableOpacity className="flex-1 bg-white rounded-2xl p-4 items-center mr-2 shadow-sm border border-gray-100">
              <View className="w-12 h-12 rounded-full bg-primary-light items-center justify-center mb-2">
                <Plus color="#F472B6" size={24} />
              </View>
              <Text className="font-semibold text-sm text-text text-center">Log Mood</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 bg-white rounded-2xl p-4 items-center mx-1 shadow-sm border border-gray-100">
              <View className="w-12 h-12 rounded-full bg-secondary-light items-center justify-center mb-2">
                <Sparkles color="#C084FC" size={24} />
              </View>
              <Text className="font-semibold text-sm text-text text-center">Ask AI</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 bg-white rounded-2xl p-4 items-center ml-2 shadow-sm border border-gray-100">
              <View className="w-12 h-12 rounded-full bg-blue-100 items-center justify-center mb-2">
                <Activity color="#3B82F6" size={24} />
              </View>
              <Text className="font-semibold text-sm text-text text-center">Fertility</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

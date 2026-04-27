import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Activity, Thermometer, MessageSquare, Calendar as CalendarIcon, Info, BarChart as ChartIcon, TrendingUp } from 'lucide-react-native';
import { Calendar } from 'react-native-calendars';
import { BarChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';

const screenWidth = Dimensions.get("window").width;

export default function TrackScreen() {
  const navigation = useNavigation<any>();
  // ... (previous state and data)
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [desire, setDesire] = useState<string | null>(null);
  
  // Mock cycle data for the calendar
  const today = new Date().toISOString().split('T')[0];
  const markedDates = {
    [today]: { selected: true, selectedColor: '#F472B6', textColor: 'white' },
    '2026-04-25': { marked: true, dotColor: '#F472B6', startingDay: true, color: '#FCE7F3' },
    '2026-04-26': { color: '#FCE7F3' },
    '2026-04-27': { color: '#FCE7F3' },
    '2026-04-28': { color: '#FCE7F3' },
    '2026-04-29': { color: '#FCE7F3', endingDay: true },
    '2026-05-08': { selected: true, selectedColor: '#C084FC', marked: true, dotColor: 'white' },
    '2026-05-06': { color: '#F3E8FF' },
    '2026-05-07': { color: '#F3E8FF' },
    '2026-05-09': { color: '#F3E8FF' },
    '2026-05-10': { color: '#F3E8FF' },
  };

  // Mock history data for charts
  const historyData = {
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    datasets: [
      {
        data: [26, 28, 30, 27, 28, 28]
      }
    ]
  };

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
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-3xl font-bold text-text">Track Today</Text>
            <Text className="text-muted text-sm">Log your cycle and symptoms, Sarah.</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-12 h-12 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-lg">S</Text>
          </TouchableOpacity>
        </View>

        {/* Cycle Calendar Card */}
        <Card className="mb-6 overflow-hidden p-0">
          <View className="p-5 border-b border-gray-50 flex-row justify-between items-center">
            <View className="flex-row items-center">
              <CalendarIcon size={20} color="#F472B6" />
              <Text className="text-lg font-bold text-text ml-2">Cycle Calendar</Text>
            </View>
            <Text className="text-xs text-primary font-bold">Day 3 of Period</Text>
          </View>
          <Calendar
            theme={{
              backgroundColor: '#ffffff',
              calendarBackground: '#ffffff',
              textSectionTitleColor: '#9CA3AF',
              selectedDayBackgroundColor: '#F472B6',
              selectedDayTextColor: '#ffffff',
              todayTextColor: '#F472B6',
              dayTextColor: '#374151',
              textDisabledColor: '#D1D5DB',
              dotColor: '#F472B6',
              selectedDotColor: '#ffffff',
              arrowColor: '#F472B6',
              monthTextColor: '#374151',
              indicatorColor: '#F472B6',
              textDayFontWeight: '500',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: '600',
              textDayFontSize: 14,
              textMonthFontSize: 16,
              textDayHeaderFontSize: 12
            }}
            markedDates={markedDates}
            markingType={'period'}
          />
          <View className="flex-row justify-around py-4 bg-gray-50/50">
            <View className="flex-row items-center">
              <View className="w-3 h-3 rounded-full bg-primary-light mr-2" />
              <Text className="text-[10px] text-muted font-bold">Period</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-3 h-3 rounded-full bg-secondary-light mr-2" />
              <Text className="text-[10px] text-muted font-bold">Fertile</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-3 h-3 rounded-full bg-secondary mr-2" />
              <Text className="text-[10px] text-muted font-bold">Ovulation</Text>
            </View>
          </View>
        </Card>

        {/* Cycle Stats */}
        <View className="flex-row mb-6">
          <Card className="flex-1 mr-2 items-center justify-center py-4 bg-white">
            <Text className="text-muted text-[10px] font-bold mb-1">AVG CYCLE</Text>
            <Text className="text-xl font-bold text-text">28 Days</Text>
          </Card>
          <Card className="flex-1 ml-2 items-center justify-center py-4 bg-white">
            <Text className="text-muted text-[10px] font-bold mb-1">AVG PERIOD</Text>
            <Text className="text-xl font-bold text-text">5 Days</Text>
          </Card>
        </View>

        {/* Cycle History Chart */}
        <Card className="mb-6 p-0 overflow-hidden">
          <View className="p-5 border-b border-gray-50 flex-row justify-between items-center">
            <View className="flex-row items-center">
              <ChartIcon size={20} color="#C084FC" />
              <Text className="text-lg font-bold text-text ml-2">Cycle History</Text>
            </View>
            <View className="flex-row items-center">
              <TrendingUp size={14} color="#10B981" />
              <Text className="text-[10px] text-green-500 font-bold ml-1">Stable</Text>
            </View>
          </View>
          <View className="pt-4 pb-2 items-center">
            <BarChart
              data={historyData}
              width={screenWidth - 40}
              height={180}
              yAxisLabel=""
              yAxisSuffix="d"
              chartConfig={{
                backgroundColor: "#ffffff",
                backgroundGradientFrom: "#ffffff",
                backgroundGradientTo: "#ffffff",
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(192, 132, 252, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(156, 163, 175, ${opacity})`,
                style: {
                  borderRadius: 16
                },
                propsForDots: {
                  r: "6",
                  strokeWidth: "2",
                  stroke: "#ffa726"
                },
                barPercentage: 0.6,
              }}
              fromZero={true}
              style={{
                marginVertical: 8,
                borderRadius: 16,
              }}
              showValuesOnTopOfBars={true}
            />
          </View>
          <Text className="text-center text-[10px] text-muted mb-4 px-6">
            Your cycle length has been very consistent over the last 6 months.
          </Text>
        </Card>

        {/* Pregnancy Probability Card */}
        <Card className="mb-6 bg-secondary-light/20 border-secondary-light">
          <View className="flex-row items-center mb-3">
            <Info size={18} color="#C084FC" />
            <Text className="text-lg font-bold text-secondary ml-2">Pregnancy Facility</Text>
          </View>
          <View className="flex-row items-center justify-between bg-white/80 p-4 rounded-2xl border border-secondary-light">
            <View>
              <Text className="text-xs text-muted font-bold mb-1">CHANCE OF PREGNANCY</Text>
              <Text className="text-lg font-bold text-text">Very Low Today</Text>
            </View>
            <View className="w-12 h-12 rounded-full bg-secondary items-center justify-center">
              <Text className="text-white font-bold">2%</Text>
            </View>
          </View>
          <Text className="text-[10px] text-muted mt-3 italic leading-4">
            Today is a "Safe Day". However, remember that no day is 100% safe without contraception if you are sexually active.
          </Text>
        </Card>


        {/* Mood */}
        <Card className="mb-4">
          <View className="flex-row items-center mb-4">
            <Heart size={18} color="#F472B6" />
            <Text className="text-lg font-bold text-text ml-2">How are you feeling?</Text>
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

        {/* Desire & Energy */}
        <Card className="mb-4">
          <View className="flex-row items-center mb-4">
            <Activity size={18} color="#C084FC" />
            <Text className="text-lg font-bold text-text ml-2">Energy & Desire</Text>
          </View>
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

        <TouchableOpacity className="bg-primary rounded-full py-5 items-center mb-24 shadow-lg">
          <Text className="text-white font-bold text-lg">Save Today's Log</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}



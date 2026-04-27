import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PieChart, TrendingUp, AlertCircle, Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';

export default function InsightsScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-3xl font-bold text-text">Insights</Text>
            <Text className="text-muted text-sm">Understanding your body's patterns.</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-12 h-12 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-lg">S</Text>
          </TouchableOpacity>
        </View>

        {/* Big Sister Tip */}
        <Card className="mb-6 bg-primary-light border-primary-200">
          <View className="flex-row items-center mb-2">
            <Heart color="#F472B6" size={20} />
            <Text className="font-bold text-primary ml-2 text-lg">Big Sister's Tip</Text>
          </View>
          <Text className="text-text leading-5 font-medium italic">
            "It's normal to feel more sensitive or have stronger feelings right before your period. Be kind to yourself and remember your body is doing something amazing."
          </Text>
        </Card>

        {/* Cycle Insights Card */}
        <Card className="mb-4 bg-primary-light border-0">
          <View className="flex-row items-center mb-4">
            <PieChart color="#F472B6" size={20} />
            <Text className="text-lg font-semibold text-text ml-2">Cycle Insights</Text>
          </View>
          
          <View className="flex-row justify-around items-center bg-white rounded-2xl py-4 shadow-sm">
            <View className="items-center">
              <Text className="text-2xl font-bold text-primary mb-1">28</Text>
              <Text className="text-xs text-muted font-medium">Avg Days</Text>
            </View>
            <View className="w-px h-10 bg-gray-100" />
            <View className="items-center">
              <Text className="text-2xl font-bold text-primary mb-1">14</Text>
              <Text className="text-xs text-muted font-medium">Days to Period</Text>
            </View>
          </View>
        </Card>

        {/* Emotional Patterns Card */}
        <Card className="mb-4 bg-white">
          <View className="flex-row items-center mb-4">
            <TrendingUp color="#C084FC" size={20} />
            <Text className="text-lg font-semibold text-text ml-2">Emotional Patterns</Text>
          </View>
          <View className="flex-row">
            <View className="w-12 h-12 rounded-full bg-secondary-light items-center justify-center mr-4 mt-1">
              <AlertCircle color="#C084FC" size={24} />
            </View>
            <Text className="flex-1 text-text leading-5">
              You often feel <Text className="font-bold">low energy</Text> and slightly sad about 3 days before your period starts. 
              This is perfectly normal and related to progesterone levels.
            </Text>
          </View>
        </Card>

        {/* Simple Chart Cards */}
        <Card className="mb-4 bg-white">
          <Text className="text-lg font-semibold text-text mb-4">Mood over Cycle</Text>
          <View className="flex-row justify-between items-end h-40 pt-4">
            <View className="items-center flex-1">
              <View className="w-8 bg-primary-light rounded-t-lg" style={{ height: '80%' }} />
              <Text className="text-xs text-muted mt-2">W1</Text>
            </View>
            <View className="items-center flex-1">
              <View className="w-8 bg-primary rounded-t-lg" style={{ height: '100%' }} />
              <Text className="text-xs text-muted mt-2">W2</Text>
            </View>
            <View className="items-center flex-1">
              <View className="w-8 bg-secondary-light rounded-t-lg" style={{ height: '60%' }} />
              <Text className="text-xs text-muted mt-2">W3</Text>
            </View>
            <View className="items-center flex-1">
              <View className="w-8 bg-secondary rounded-t-lg" style={{ height: '30%' }} />
              <Text className="text-xs text-muted mt-2">W4</Text>
            </View>
          </View>
        </Card>
        
        {/* Cycle Phases Overview */}
        <Card className="mb-8 bg-white">
          <Text className="text-lg font-semibold text-text mb-4">Cycle Phases Overview</Text>
          <View className="flex-row h-10 rounded-full overflow-hidden">
            <View className="flex-[1] bg-primary justify-center items-center">
              <Text className="text-[10px] text-white font-bold">Period</Text>
            </View>
            <View className="flex-[1.5] bg-gray-100 justify-center items-center border-l border-white">
              <Text className="text-[10px] text-muted font-bold">Follicular</Text>
            </View>
            <View className="flex-[0.5] bg-accent justify-center items-center border-l border-white">
              <Text className="text-[10px] text-white font-bold" numberOfLines={1}>Ovul.</Text>
            </View>
            <View className="flex-[2] bg-gray-100 justify-center items-center border-l border-white">
              <Text className="text-[10px] text-muted font-bold">Luteal</Text>
            </View>
          </View>
        </Card>
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, ChevronRight, User as UserIcon, Calendar, Bell, Shield, Circle } from 'lucide-react-native';
import Card from '../components/Card';

export default function ProfileScreen() {
  const [cycleLength] = useState(28);
  const [periodLength] = useState(5);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-3xl font-bold text-text">Profile</Text>
          <TouchableOpacity className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm">
            <Settings color="#9CA3AF" size={20} />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center mb-8 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          <View className="w-16 h-16 rounded-full bg-primary-light items-center justify-center mr-4">
            <Text className="text-primary font-bold text-2xl">S</Text>
          </View>
          <View>
            <Text className="text-xl font-bold text-text">Sarah Jenkins</Text>
            <Text className="text-muted mt-1">sarah.j@example.com</Text>
          </View>
        </View>

        <Text className="text-lg font-bold text-text mb-3 px-1">Cycle Settings</Text>
        <Card className="mb-6 bg-white p-0 overflow-hidden">
          <TouchableOpacity className="flex-row justify-between items-center p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-primary-light items-center justify-center mr-3">
                <Calendar color="#F472B6" size={20} />
              </View>
              <Text className="font-semibold text-text text-base">Cycle Length</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-muted mr-2">{cycleLength} Days</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </View>
          </TouchableOpacity>
          
          <View className="h-px bg-gray-100 ml-16" />
          
          <TouchableOpacity className="flex-row justify-between items-center p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-red-100 items-center justify-center mr-3">
                <Circle fill="#EF4444" color="#EF4444" size={12} />
              </View>
              <Text className="font-semibold text-text text-base">Period Length</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-muted mr-2">{periodLength} Days</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </View>
          </TouchableOpacity>
        </Card>

        <Text className="text-lg font-bold text-text mb-3 px-1">Preferences</Text>
        <Card className="mb-8 bg-white p-0 overflow-hidden">
          <TouchableOpacity className="flex-row justify-between items-center p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-secondary-light items-center justify-center mr-3">
                <UserIcon color="#C084FC" size={20} />
              </View>
              <Text className="font-semibold text-text text-base">Current Goal</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-muted mr-2">Avoid Pregnancy</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </View>
          </TouchableOpacity>
          
          <View className="h-px bg-gray-100 ml-16" />
          
          <TouchableOpacity className="flex-row justify-between items-center p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-blue-100 items-center justify-center mr-3">
                <Bell color="#3B82F6" size={20} />
              </View>
              <Text className="font-semibold text-text text-base">Notifications</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-muted mr-2">On</Text>
              <ChevronRight color="#9CA3AF" size={20} />
            </View>
          </TouchableOpacity>

          <View className="h-px bg-gray-100 ml-16" />
          
          <TouchableOpacity className="flex-row justify-between items-center p-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-gray-100 items-center justify-center mr-3">
                <Shield color="#6B7280" size={20} />
              </View>
              <Text className="font-semibold text-text text-base">Privacy</Text>
            </View>
            <ChevronRight color="#9CA3AF" size={20} />
          </TouchableOpacity>
        </Card>
        
        <TouchableOpacity className="py-4 items-center mb-8 border border-red-200 bg-red-50 rounded-full">
          <Text className="text-red-500 font-bold text-lg">Log Out</Text>
        </TouchableOpacity>
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}

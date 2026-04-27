import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, MessageSquare, Shield, PenTool } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';

export default function CommunityScreen() {
  const navigation = useNavigation<any>();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Period Talk', 'Emotional Support', 'Pregnancy', 'Wellness'];

  const posts = [
    {
      id: 1,
      category: 'Emotional Support',
      text: 'I feel so tired and unmotivated during my luteal phase. Is this normal? How do you all manage?',
      likes: 24,
      comments: 5,
      time: '2h ago'
    },
    {
      id: 2,
      category: 'Period Talk',
      text: 'What are your best remedies for severe cramps? Heating pads just aren\'t cutting it this time 😭',
      likes: 56,
      comments: 18,
      time: '4h ago'
    },
    {
      id: 3,
      category: 'Wellness',
      text: 'Started tracking my cycle with HerEra last month, and honestly just knowing why I feel a certain way helps so much.',
      likes: 102,
      comments: 12,
      time: '1d ago'
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-3xl font-bold text-text">Community</Text>
            <Text className="text-muted text-sm">A safe, private space to share and learn.</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-12 h-12 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-lg">S</Text>
          </TouchableOpacity>
        </View>

        {/* Hotline Banner */}
        <TouchableOpacity className="bg-secondary p-4 rounded-3xl mb-6 shadow-sm border border-secondary-light">
          <View className="flex-row items-center">
            <Heart color="white" size={20} />
            <Text className="text-white font-bold text-lg ml-2">Need private help?</Text>
          </View>
          <Text className="text-white opacity-90 text-xs mt-1">Call 8011 for free, youth-friendly health advice.</Text>
        </TouchableOpacity>

        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center bg-secondary-light/30 border border-secondary-light rounded-xl p-3 flex-1 mr-4">
            <Shield color="#C084FC" size={16} />
            <Text className="text-secondary font-medium ml-2 text-sm flex-1">
              Anonymous & Safe
            </Text>
          </View>
          <TouchableOpacity className="w-12 h-12 bg-primary rounded-full items-center justify-center shadow-sm">
            <PenTool color="white" size={22} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View className="mb-6">
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
          >
            {categories.map(cat => (
              <TouchableOpacity 
                key={cat}
                className={`mr-2 px-6 py-3 rounded-full border ${activeCategory === cat ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
                onPress={() => setActiveCategory(cat)}
              >
                <Text className={`font-bold text-sm ${activeCategory === cat ? 'text-white' : 'text-text'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Feed */}
        <View>
          {posts.map(post => (
            <Card key={post.id} className="mb-4 bg-white">
              <View className="flex-row justify-between mb-2">
                <Text className="text-xs text-primary font-bold">{post.category}</Text>
                <Text className="text-xs text-muted">{post.time}</Text>
              </View>
              
              <Text className="text-text leading-6 mb-4 text-base">
                {post.text}
              </Text>
              
              <View className="flex-row items-center border-t border-gray-50 pt-4">
                <TouchableOpacity className="flex-row items-center mr-8">
                  <Heart color="#F472B6" size={22} />
                  <Text className="ml-2 text-muted font-bold">{post.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center">
                  <MessageSquare color="#9CA3AF" size={22} />
                  <Text className="ml-2 text-muted font-bold">{post.comments}</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>
        <View className="h-24" />
      </ScrollView>
    </SafeAreaView>
  );
}

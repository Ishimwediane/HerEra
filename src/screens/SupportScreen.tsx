import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Bot, Sparkles, Heart, Info, AlertTriangle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export default function SupportScreen() {
  const navigation = useNavigation<any>();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi Sarah! I'm your Big Sister. I'm here to listen and help you understand your body without any judgment. What's on your mind today?",
      sender: 'ai'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const categories = [
    { label: "Hormones", icon: Sparkles, color: "#F472B6" },
    { label: "Safety", icon: Heart, color: "#C084FC" },
    { label: "Emergencies", icon: AlertTriangle, color: "#FB923C" },
    { label: "Body Info", icon: Info, color: "#3B82F6" },
  ];

  const suggestedPrompts = {
    Hormones: ["Why am I so moody?", "Understanding desire", "Managing acne"],
    Safety: ["How to use a condom", "Pill side effects", "Safe relationships"],
    Emergencies: ["I missed my period", "Missed a pill", "Unplanned pregnancy"],
    "Body Info": ["Cervical mucus", "Cycle phases", "Healthy eating"],
  };

  const [activeCategory, setActiveCategory] = useState<keyof typeof suggestedPrompts | null>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const newUserMsg: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      let aiText = "I hear you, and it's completely normal to feel this way. Many young women experience this during their cycle. Remember, your feelings are valid and you are not alone.";
      
      if (text.toLowerCase().includes('missed my period')) {
        aiText = "Take a deep breath. A missed period can happen for many reasons like stress or illness, not just pregnancy. Have you taken a test yet? I can guide you through the next steps.";
      } else if (text.toLowerCase().includes('condom')) {
        aiText = "That's a very responsible question! Using a condom correctly every time is the best way to protect yourself. Would you like me to show you the step-by-step guide?";
      }

      const newAiMsg: Message = { id: (Date.now() + 1).toString(), text: aiText, sender: 'ai' };
      setMessages(prev => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-gray-100 shadow-sm">
          <View className="flex-row items-center">
            <View className="relative">
              <View className="w-12 h-12 rounded-full bg-primary-light items-center justify-center">
                <Bot color="#F472B6" size={28} />
              </View>
              <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </View>
            <View className="ml-3">
              <Text className="text-xl font-bold text-text">Big Sister AI</Text>
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-primary mr-1" />
                <Text className="text-xs text-muted font-medium">Listening to you</Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-10 h-10 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-sm">S</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          className="flex-1 px-4"
          ref={scrollViewRef}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        >
          <View className="py-4">
            {messages.map(msg => (
              <View 
                key={msg.id} 
                className={`mb-4 max-w-[85%] rounded-2xl p-4 shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-primary self-end rounded-tr-none' 
                    : 'bg-white self-start rounded-tl-none border border-gray-50'
                }`}
              >
                <Text className={`${msg.sender === 'user' ? 'text-white' : 'text-text'} text-[15px] leading-6`}>
                  {msg.text}
                </Text>
              </View>
            ))}
            {isTyping && (
              <View className="bg-white self-start rounded-2xl rounded-tl-none border border-gray-50 p-4 mb-4 shadow-sm">
                <Text className="text-muted italic text-sm">Big Sister is typing...</Text>
              </View>
            )}
          </View>
        </ScrollView>

        <View className="bg-white border-t border-gray-100 pb-6">
          {/* Quick Actions / Categories */}
          <View className="px-4 py-3">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
              {categories.map((cat, i) => (
                <TouchableOpacity 
                  key={i} 
                  onPress={() => setActiveCategory(activeCategory === cat.label ? null : cat.label as any)}
                  className={`flex-row items-center px-4 py-2 rounded-full mr-2 border ${
                    activeCategory === cat.label ? 'bg-primary border-primary' : 'bg-white border-gray-200'
                  }`}
                >
                  <cat.icon size={14} color={activeCategory === cat.label ? "white" : cat.color} />
                  <Text className={`ml-2 text-sm font-semibold ${activeCategory === cat.label ? 'text-white' : 'text-text'}`}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {activeCategory && (
              <View className="flex-row flex-wrap mt-2">
                {suggestedPrompts[activeCategory].map((prompt, i) => (
                  <TouchableOpacity 
                    key={i} 
                    onPress={() => handleSend(prompt)}
                    className="bg-gray-50 px-3 py-2 rounded-lg mr-2 mb-2 border border-gray-100"
                  >
                    <Text className="text-primary text-xs font-medium">{prompt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Input Area */}
          <View className="px-4 flex-row items-center">
            <View className="flex-1 flex-row items-center bg-gray-50 rounded-2xl px-4 py-1 border border-gray-100">
              <TextInput 
                className="flex-1 text-text h-12 text-[16px]"
                placeholder="Ask your Big Sister anything..."
                placeholderTextColor="#9CA3AF"
                value={input}
                onChangeText={setInput}
                multiline={false}
              />
              <TouchableOpacity 
                className={`ml-2 w-10 h-10 rounded-full items-center justify-center ${input.trim() ? 'bg-primary shadow-md' : 'bg-gray-200'}`}
                onPress={() => handleSend(input)}
                disabled={!input.trim()}
              >
                <Send color={input.trim() ? "white" : "#9CA3AF"} size={18} />
              </TouchableOpacity>
            </View>
          </View>
          
          <Text className="text-center text-[10px] text-muted mt-3 px-6">
            Our advice is supportive but not a substitute for professional medical help. For emergencies, call 8011.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

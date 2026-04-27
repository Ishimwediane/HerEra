import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, AlertCircle, HelpCircle, ShieldCheck } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';

const guides = [
  {
    id: 'missed-period',
    title: "I missed my period",
    subtitle: "What to do next?",
    icon: AlertCircle,
    color: "#F472B6",
    steps: [
      "Don't panic. Stress can delay your cycle.",
      "Check your calendar. Are you more than 7 days late?",
      "Take a pregnancy test if you've been sexually active.",
      "Consult a health worker if you miss 3 periods in a row."
    ]
  },
  {
    id: 'missed-pill',
    title: "I missed a pill",
    subtitle: "Contraception guide",
    icon: ShieldCheck,
    color: "#C084FC",
    steps: [
      "Take the missed pill as soon as you remember.",
      "Take your next pill at the usual time.",
      "Use a condom for the next 7 days.",
      "Ask your Big Sister AI for specific advice."
    ]
  },
  {
    id: 'condom-guide',
    title: "Condom Guide",
    subtitle: "Stay safe & protected",
    icon: HelpCircle,
    color: "#3B82F6",
    steps: [
      "Check the expiry date first.",
      "Open carefully (don't use your teeth!).",
      "Pinch the tip to leave room for fluid.",
      "Roll it all the way down."
    ]
  }
];

export default function GuideScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-3xl font-bold text-text">Guides</Text>
            <Text className="text-muted text-sm">Quick, reliable advice for your peace of mind.</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')}
            className="w-12 h-12 rounded-full bg-primary-light items-center justify-center border-2 border-white shadow-sm"
          >
            <Text className="text-primary font-bold text-lg">S</Text>
          </TouchableOpacity>
        </View>

        {guides.map((guide) => (
          <Card key={guide.id} className="mb-6 overflow-hidden">
            <View className="flex-row items-center mb-4">
              <View className="w-12 h-12 rounded-2xl items-center justify-center" style={{ backgroundColor: guide.color + '20' }}>
                <guide.icon color={guide.color} size={24} />
              </View>
              <View className="ml-4 flex-1">
                <Text className="text-lg font-bold text-text">{guide.title}</Text>
                <Text className="text-xs text-muted">{guide.subtitle}</Text>
              </View>
            </View>

            <View className="space-y-3">
              {guide.steps.map((step, index) => (
                <View key={index} className="flex-row items-start">
                  <View className="w-6 h-6 rounded-full bg-gray-50 items-center justify-center mr-3 mt-0.5">
                    <Text className="text-[10px] font-bold text-muted">{index + 1}</Text>
                  </View>
                  <Text className="flex-1 text-sm text-text leading-5">{step}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity className="mt-6 flex-row items-center justify-center py-3 rounded-xl bg-gray-50">
              <Text className="text-primary font-bold text-sm mr-2">Ask more details</Text>
              <ChevronRight size={16} color="#F472B6" />
            </TouchableOpacity>
          </Card>
        ))}

        <View className="bg-primary-light p-6 rounded-3xl mb-10 items-center border border-primary-200">
          <Text className="text-primary font-bold text-center mb-2">Need to talk to a human?</Text>
          <Text className="text-xs text-primary text-center mb-4 opacity-80">Call the free youth hotline for private advice.</Text>
          <TouchableOpacity className="bg-primary px-8 py-3 rounded-full">
            <Text className="text-white font-bold">Call 8011</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

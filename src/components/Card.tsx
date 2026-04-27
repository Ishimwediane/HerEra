import React from 'react';
import { View, ViewProps, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
  onPress?: TouchableOpacityProps['onPress'];
}

export default function Card({ children, className = '', onPress, ...props }: CardProps) {
  const baseClasses = "bg-white rounded-3xl p-5 shadow-sm border border-gray-100";
  const combinedClasses = `${baseClasses} ${className}`;

  if (onPress) {
    return (
      <TouchableOpacity 
        className={combinedClasses} 
        onPress={onPress}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View className={combinedClasses} {...props}>
      {children}
    </View>
  );
}

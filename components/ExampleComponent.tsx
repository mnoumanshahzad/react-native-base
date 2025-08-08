import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface ExampleComponentProps {
  title: string;
  onPress?: () => void;
}

export const ExampleComponent: React.FC<ExampleComponentProps> = ({ 
  title, 
  onPress 
}) => {
  return (
    <View className="p-4 bg-blue-100 rounded-lg m-2">
      <Text className="text-lg font-bold text-blue-900 mb-2">
        {title}
      </Text>
      <TouchableOpacity 
        className="bg-blue-500 px-4 py-2 rounded-md"
        onPress={onPress}
      >
        <Text className="text-white text-center font-semibold">
          Press Me
        </Text>
      </TouchableOpacity>
    </View>
  );
}; 
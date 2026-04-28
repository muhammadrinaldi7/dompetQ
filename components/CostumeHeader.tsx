// src/components/CustomHeader.tsx
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

// Definisikan tipe untuk Props
interface CustomHeaderProps {
  title: string;
}

export default function CustomHeader({ title }: CustomHeaderProps) {
  const router = useRouter();
  const { user } = useAuthStore();

  const handleProfilePress = () => {
    if (user) {
      router.push('/profile');
    } else {
      router.push('/login');
    }
  };

  return (
    <View className="flex-row justify-between items-center bg-white px-5 py-5 shadow-sm border-b border-gray-50">
      <Text className="text-xl font-bold text-gray-800">{title}</Text>
      <TouchableOpacity onPress={handleProfilePress} className="flex-row items-center">
        {user ? (
          <View className="flex-row items-center bg-gray-50 pl-3 pr-1.5 py-1 rounded-full border border-gray-100">
            <Text className="text-sm font-semibold text-gray-600 mr-2">
              {user.name}
            </Text>
            <View className="w-8 h-8 bg-teal-600 rounded-full justify-center items-center">
              <Text className="text-white font-bold text-sm">{user.name.charAt(0).toUpperCase()}</Text>
            </View>
          </View>
        ) : (
          <View className="bg-teal-600 px-4 py-2 rounded-xl flex-row items-center">
            <FontAwesome6 name="right-to-bracket" size={14} color="white" />
            <Text className="text-white font-bold ml-2 text-sm">Masuk</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}
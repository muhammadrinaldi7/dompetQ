// src/components/CustomHeader.tsx
import { usePropsStore } from '@/store/usePropsStore';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';
import { ModalConfirmation } from './ui/modal-confirmation';

// Definisikan tipe untuk Props
interface CustomHeaderProps {
  title: string;
}

export default function CustomHeader({ title }: CustomHeaderProps) {
  const router = useRouter();
  // Karena sudah pakai TS, 'user' otomatis terdeteksi memiliki properti 'name'
  const { user, logout } = useAuthStore();
  const { openModal, setOpenModal } = usePropsStore();
  const handleAuthAction = () => {
    if (user) {
      setOpenModal(true);
    } else {
      router.push('/login');
    }
  };

  return (
    <View className="flex-row justify-between items-center bg-white px-4 py-6 shadow-sm border-b border-gray-100">
      <Text className="text-xl font-bold text-gray-800">{title}</Text>
      <ModalConfirmation />
      <TouchableOpacity onPress={handleAuthAction} className="flex-row items-center">
        {user ? (
          <View className="flex-row items-center bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
            <Text className="text-sm font-medium text-gray-700 mr-2">
              Hai, {user.name}
            </Text>
            <View className="w-8 h-8 bg-blue-100 rounded-full justify-center items-center">
              <Text className="text-blue-600 font-bold">{user.name.charAt(0)}</Text>
            </View>
          </View>
        ) : (
          <View className="bg-blue-600 px-4 py-2 rounded-xl flex-row items-center">
            <FontAwesome name="sign-in" size={16} color="white" />
            <Text className="text-white font-bold ml-2">Masuk</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}
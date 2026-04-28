import { useWallets } from '@/api/useWallets';
import { useSession } from '@/middleware/ctx';
import { useAuthStore } from '@/store/useAuthStore';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { signOut } = useSession();
  const { data: wallets = []} = useWallets();
  const handleLogout = () => {
    Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: () => {
          logout();
          signOut();
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F7]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header Bar */}
        <View className="flex-row items-center px-6 py-4">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
            <FontAwesome6 name="chevron-left" size={18} color="#0D9488" />
          </TouchableOpacity>
          <Text className="text-lg font-bold text-gray-800">Profil</Text>
        </View>

        {/* Profile Card */}
        <View className="mx-6 bg-white rounded-3xl p-6 items-center shadow-sm border border-gray-100 mb-6">
          {/* Avatar */}
          <View className="w-24 h-24 bg-teal-600 rounded-full justify-center items-center mb-4 shadow-md">
            <Text className="text-white text-4xl font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
          <Text className="text-xl font-bold text-gray-800 mb-1">{user?.name || 'Pengguna'}</Text>
          <Text className="text-gray-500 text-sm">{user?.email || '-'}</Text>
        </View>

        {/* Info Section */}
        <Text className="text-gray-500 text-xs font-semibold mb-3 ml-7 uppercase">Informasi Akun</Text>
        <View className="mx-6 bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-6">
          {/* Name Row */}
          <View className="flex-row items-center px-5 py-4 border-b border-gray-50">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="user" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Nama Lengkap</Text>
              <Text className="text-gray-800 text-base font-semibold">{user?.name || '-'}</Text>
            </View>
          </View>
          {/* Email Row */}
          <View className="flex-row items-center px-5 py-4 border-b border-gray-50">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="envelope" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Email</Text>
              <Text className="text-gray-800 text-base font-semibold">{user?.email || '-'}</Text>
            </View>
          </View>
          {/* Member Since Row */}
          <View className="flex-row items-center px-5 py-4">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="calendar" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Status</Text>
              <Text className="text-gray-800 text-base font-semibold">Anggota Aktif</Text>
            </View>
          </View>
          <View className="flex-row items-center px-5 py-4">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="wallet" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Dompet</Text>
              <Text className="text-gray-800 text-base font-semibold">
                <TouchableOpacity onPress={() => router.push('/wallets')}>
                    <Text className="text-gray-800 text-base font-semibold">
                        {wallets?.length}
                    </Text>
                </TouchableOpacity>
              </Text>
            </View>
          </View>
        </View>

        {/* App Info */}
        <Text className="text-gray-500 text-xs font-semibold mb-3 ml-7 uppercase">Tentang</Text>
        <View className="mx-6 bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-8">
          <View className="flex-row items-center px-5 py-4 border-b border-gray-50">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="mobile-screen" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Aplikasi</Text>
              <Text className="text-gray-800 text-base font-semibold">DompetQ v1.0.0</Text>
            </View>
          </View>
          <View className="flex-row items-center px-5 py-4">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-4">
              <FontAwesome6 name="shield-halved" size={16} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-0.5">Keamanan</Text>
              <Text className="text-gray-800 text-base font-semibold">Data Anda terenkripsi</Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <View className="mx-6">
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            className="w-full py-4 rounded-2xl items-center bg-red-50 border border-red-200"
          >
            <View className="flex-row items-center">
              <FontAwesome6 name="right-from-bracket" size={16} color="#EF4444" />
              <Text className="text-red-500 font-bold text-base ml-3">Keluar dari Akun</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

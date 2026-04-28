// app/register.tsx
import { AuthAPI } from '@/api/Auth';
import { useAuthStore } from '@/store/useAuthStore';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator, Alert,
  KeyboardAvoidingView, Platform,
  ScrollView,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const router = useRouter();
  const loginAction = useAuthStore((state) => state.login);
  
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Perhatian', 'Semua kolom wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      const response = await AuthAPI.register(name, email, password);
      if (response.success) {
        const { user, token } = response.data;
        loginAction(user, token);
        Alert.alert('Berhasil', 'Akun berhasil dibuat!', [
          { text: 'Lanjut', onPress: () => router.replace('/(tabs)') }
        ]);
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      const errorData = error.response?.data?.errors;
      let errorMessage = error.response?.data?.message || 'Gagal mendaftar.';
      
      if (errorData) {
        const firstErrorKey = Object.keys(errorData)[0];
        errorMessage = errorData[firstErrorKey][0] as any;
      }
      setMessage(errorMessage);
      setTimeout(() => {
        setMessage('');
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F7]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
          
          <View className="mb-8 mt-4">
            <Text className="text-3xl font-extrabold text-gray-800 mb-2">Buat Akun</Text>
            <Text className="text-gray-500 text-base">Mulai atur keuanganmu hari ini.</Text>
          </View>

          {/* Form Container */}
          <View className="bg-white rounded-3xl overflow-hidden mb-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center px-5 py-4 border-b border-gray-50">
              <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="user" size={14} color="#0D9488" />
              </View>
              <TextInput
                className="flex-1 text-gray-800 text-base"
                placeholder="Nama Lengkap"
                placeholderTextColor="#C7C7CC"
                value={name}
                onChangeText={setName}
                editable={!loading}
              />
            </View>
            <View className="flex-row items-center px-5 py-4 border-b border-gray-50">
              <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="envelope" size={14} color="#0D9488" />
              </View>
              <TextInput
                className="flex-1 text-gray-800 text-base"
                placeholder="Email"
                placeholderTextColor="#C7C7CC"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                editable={!loading}
              />
            </View>
            <View className="flex-row items-center px-5 py-4">
              <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="lock" size={14} color="#0D9488" />
              </View>
              <TextInput
                className="flex-1 text-gray-800 text-base"
                placeholder="Kata Sandi (Minimal 8 karakter)"
                placeholderTextColor="#C7C7CC"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!loading}
              />
            </View>
          </View>

          {/* Error Message */}
          {message && (
            <View className="flex justify-center py-3 px-4 items-center bg-red-50 rounded-2xl mb-4 border border-red-200">
              <Text className="text-red-500 text-sm font-medium">{message}</Text>
            </View>
          )}

          {/* Primary Button */}
          <TouchableOpacity 
            className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${loading ? 'bg-teal-400' : 'bg-teal-600'}`}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="white" className="mr-2" />
            ) : null}
            <Text className="text-white font-bold text-lg">
              {loading ? 'Memproses...' : 'Daftar Sekarang'}
            </Text>
          </TouchableOpacity>

          {/* Secondary Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-500">Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => router.back()} disabled={loading}>
              <Text className="text-teal-600 font-bold">Masuk</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
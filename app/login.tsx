// app/login.tsx
import { AuthAPI } from '@/api/Auth';
import { useSession } from '@/middleware/ctx';
import { useAuthStore } from '@/store/useAuthStore';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { signIn } = useSession();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Perhatian', 'Email dan Password wajib diisi.');
      return;
    }
    setLoading(true);
    try {
      const response = await AuthAPI.login(email, password);
      login(response.data.user, response.data.token);
      signIn();
      router.replace('/(tabs)');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Terjadi kesalahan jaringan.';
      Alert.alert('Gagal Masuk', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F7]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1 justify-center px-6"
      >
        <View className="mb-10 items-center">
          {/* Logo */}
          <View className="w-20 h-20 bg-teal-600 rounded-3xl justify-center items-center mb-6 shadow-lg">
            <FontAwesome6 name="wallet" size={32} color="white" />
          </View>
          <Text className="text-3xl font-extrabold text-gray-800 mb-2">DompetQ</Text>
          <Text className="text-gray-500 text-base">Silakan masuk ke akun Anda</Text>
        </View>

        {/* Form Container */}
        <View className="bg-white rounded-3xl overflow-hidden mb-6 shadow-sm border border-gray-100">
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
              placeholder="Kata Sandi"
              placeholderTextColor="#C7C7CC"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />
          </View>
        </View>

        {/* Primary Button */}
        <TouchableOpacity 
          className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${loading ? 'bg-teal-400' : 'bg-teal-600'}`}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="white" className="mr-2" />
          ) : null}
          <Text className="text-white font-bold text-lg">
            {loading ? 'Memproses...' : 'Masuk'}
          </Text>
        </TouchableOpacity>

        {/* Secondary Link */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push('/register')} disabled={loading}>
            <Text className="text-teal-600 font-bold">Daftar di sini</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
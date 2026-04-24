// app/login.tsx
import { AuthAPI } from '@/api/Auth';
import { useSession } from '@/middleware/ctx';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  
  // Beri tipe string secara eksplisit pada state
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
      // Menembak API Laravel
      const response = await AuthAPI.login(email, password);

      // Response standar API kita (Trait ApiResponse)
      login(response.data.user, response.data.token);
      signIn();
      router.replace('/(tabs)'); // Atau router.replace('/(tabs)')

    } catch (error: any) {
      // Tangkap pesan error dari API Laravel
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
          {/* Icon/Logo Placeholder */}
          <View className="w-20 h-20 bg-[#007AFF] rounded-3xl justify-center items-center mb-6 shadow-sm">
            <Text className="text-white text-3xl font-bold">Rp</Text>
          </View>
          <Text className="text-3xl font-bold text-black mb-2">DompetQ</Text>
          <Text className="text-gray-500 text-base">Silakan masuk ke akun Anda</Text>
        </View>

        {/* Form Container ala iOS (White Card) */}
        <View className="bg-white rounded-2xl overflow-hidden mb-6">
          <View className="border-b border-gray-100">
            <TextInput
              className="w-full px-4 py-4 text-black text-base"
              placeholder="Email"
              placeholderTextColor="#C7C7CC"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />
          </View>
          <View>
            <TextInput
              className="w-full px-4 py-4 text-black text-base"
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
          className={`w-full py-4 rounded-xl items-center flex-row justify-center ${loading ? 'bg-blue-400' : 'bg-[#007AFF]'}`}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" className="mr-2" />
          ) : null}
          <Text className="text-white font-semibold text-lg">
            {loading ? 'Memproses...' : 'Masuk'}
          </Text>
        </TouchableOpacity>

        {/* Secondary Link */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push('/register')} disabled={loading}>
            <Text className="text-[#007AFF] font-semibold">Daftar di sini</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
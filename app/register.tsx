// app/register.tsx
import { AuthAPI } from '@/api/Auth';
import { useAuthStore } from '@/store/useAuthStore';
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
      // Menembak API Laravel
      const response = await AuthAPI.register(name, email, password);
        console.log("Debug Response", response);
      // Response register kita mengembalikan Token, jadi bisa auto-login
      if (response.success) {
        const { user, token } = response.data; // Menyesuaikan dengan format AuthController Anda
        console.log("Debug User", user);
        console.log("Debug Token", token);
        loginAction(user, token);
        Alert.alert('Berhasil', 'Akun berhasil dibuat!', [
          { text: 'Lanjut', onPress: () => router.replace('/(tabs)') }
        ]);
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      // console.log("Debug Error", error.response);
      // Menangkap error validasi dari FormRequest Laravel (misal: email sudah dipakai)
      
      const errorData = error.response?.data?.errors;
      let errorMessage = error.response?.data?.message || 'Gagal mendaftar.';
      
      if (errorData) {
        // Ambil pesan error pertama dari array validasi
        const firstErrorKey = Object.keys(errorData)[0];
        errorMessage = errorData[firstErrorKey][0] as any;
        // console.log("Debug Error", errorMessage);
      }
      setMessage(errorMessage);
      setTimeout(()=>{
        setMessage('');
      },5000)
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
            <Text className="text-3xl font-bold text-black mb-2">Buat Akun</Text>
            <Text className="text-gray-500 text-base">Mulai atur keuanganmu hari ini.</Text>
          </View>

          {/* Form Container */}
          <View className="bg-white rounded-2xl overflow-hidden mb-6 shadow-sm">
            <View className="border-b border-gray-100">
              <TextInput
                className="w-full px-4 py-4 text-black text-base"
                placeholder="Nama Lengkap"
                placeholderTextColor="#C7C7CC"
                value={name}
                onChangeText={setName}
                editable={!loading}
              />
            </View>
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
                placeholder="Kata Sandi (Minimal 8 karakter)"
                placeholderTextColor="#C7C7CC"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!loading}
              />
            </View>
          </View>
          {
            message && (
              <View className='flex justify-center py-4 px-2 items-center border border-red-200 bg-gray-200 rounded-xl mb-4'>
                <Text className='text-red-400'>{message}</Text>
              </View>
            )
          }

          {/* Primary Button */}
          <TouchableOpacity 
            className={`w-full py-4 rounded-xl items-center flex-row justify-center ${loading ? 'bg-blue-400' : 'bg-[#007AFF]'}`}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" className="mr-2" />
            ) : null}
            <Text className="text-white font-semibold text-lg">
              {loading ? 'Memproses...' : 'Daftar Sekarang'}
            </Text>
          </TouchableOpacity>

          {/* Secondary Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-500">Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => router.back()} disabled={loading}>
              <Text className="text-[#007AFF] font-semibold">Masuk</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
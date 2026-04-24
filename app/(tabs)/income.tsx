import { useAddTransaction, useCategories } from "@/api/useTransactions";
import { FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function IncomeScreen() {
  const router = useRouter();
  
  // State Form
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [date] = useState(new Date().toISOString().split('T')[0]); // Default hari ini (YYYY-MM-DD)

  // 2. INISIALISASI MUTATION
  const { mutate: addTransaction, isPending } = useAddTransaction();
  
  // 1. Ambil Kategori dari Backend
  const { data: categories=[], isRefetching, isLoading: isLoadingCategories } = useCategories();
  
  if(isLoadingCategories){
    return (
      <View className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator color="#34C759" />
      </View>
    );
  }
  
  // 2. Filter kategori berdasarkan tipe (Income)
  const filteredCategories = categories?.filter(cat => cat.type === 'income');
  
  // 3. Fungsi Simpan Transaksi
  const handleSave = async () => {
    if (!title || !amount || !categoryId) {
      Alert.alert('Perhatian', 'Mohon lengkapi semua data transaksi.');
      return;
    }

    addTransaction(
      {
        title,
        amount: parseFloat(amount),
        type: 'income',
        category_id: categoryId,
        transaction_date: date,
      },
      {
        onSuccess: () => {
          Alert.alert('Berhasil', 'Pemasukan telah dicatat!', [
            { 
              text: 'OK', 
              onPress: () => {
                setTitle('');
                setAmount('');
                setCategoryId(null);
                router.replace('/(tabs)/history'); 
              } 
            }
          ]);
        },
        onError: (error: any) => {
          const msg = error.response?.data?.message || 'Gagal menyimpan transaksi.';
          Alert.alert('Error', msg);
        }
      }
    );
  };

  return (
    <ScrollView className="flex-1 bg-[#F2F2F7]" contentContainerStyle={{ paddingBottom: 40 }}>
      <View className="px-6 pt-6">

        {/* --- INPUT GROUP --- */}
        <View className="bg-white rounded-2xl overflow-hidden mb-6 shadow-sm border border-green-100">
          <View className="flex-row items-center px-4 py-4 border-b border-gray-100">
            <Text className="w-24 text-gray-700 font-medium text-base">Judul</Text>
            <TextInput 
              placeholder="Misal: Gaji Bulanan"
              className="flex-1 text-black text-base"
              value={title}
              onChangeText={setTitle}
            />
          </View>
          <View className="flex-row items-center px-4 py-4">
            <Text className="w-24 text-gray-700 font-medium text-base">Nominal</Text>
            <TextInput 
              placeholder="0"
              keyboardType="numeric"
              className="flex-1 text-green-600 text-base font-bold"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
        </View>

        {/* --- PILIH KATEGORI --- */}
        <Text className="text-gray-500 text-sm font-semibold mb-3 ml-1 uppercase">Kategori Pemasukan</Text>
        <View className="flex-row flex-wrap justify-between">
          {filteredCategories?.map((cat) => (
            <TouchableOpacity 
              key={cat.id}
              onPress={() => setCategoryId(cat.id)}
              className={`w-[48%] bg-white p-4 rounded-2xl mb-4 items-center shadow-sm border-2 ${categoryId === cat.id ? 'border-green-500' : 'border-transparent'}`}
            >
              <View className="w-10 h-10 rounded-full items-center justify-center mb-2 bg-green-100">
                <FontAwesome6 name={(cat.icon || 'circle-question') as any} size={18} color="#16a34a" />
              </View>
              <Text className={`text-xs font-semibold text-center ${categoryId === cat.id ? 'text-green-600' : 'text-gray-600'}`}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- TOMBOL SIMPAN --- */}
        <TouchableOpacity 
          onPress={handleSave}
          disabled={isPending}
          className={`w-full py-4 rounded-2xl items-center mt-4 shadow-sm ${isPending ? 'bg-gray-400' : 'bg-green-500'}`}
        >
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Simpan Pemasukan</Text>
          )}
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

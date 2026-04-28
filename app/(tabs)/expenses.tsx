import { useAddTransaction, useCategories } from "@/api/useTransactions";
import { FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ExpensesScreen() {
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [walletId, setWalletId] = useState<number | null>(1); // Hardcoded for now
  const [date] = useState(new Date().toISOString().split('T')[0]);

  const { mutate: addTransaction, isPending } = useAddTransaction();
  const { data: categories=[], isLoading: isLoadingCategories } = useCategories();
  
  if(isLoadingCategories){
    return (
      <View className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator color="#0D9488" />
      </View>
    );
  }
  
  const filteredCategories = categories?.filter(cat => cat.type === 'expense');
  
  const handleSave = async () => {
    if (!title || !amount || !categoryId) {
      Alert.alert('Perhatian', 'Mohon lengkapi semua data transaksi.');
      return;
    }

    addTransaction(
      {
        title,
        amount: parseFloat(amount),
        type: 'expense',
        category_id: categoryId,
        wallet_id: 1, // Hardcoded for now
        transaction_date: date,
      },
      {
        onSuccess: () => {
          Alert.alert('Berhasil', 'Pengeluaran telah dicatat!', [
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
        <View className="bg-white rounded-3xl overflow-hidden mb-6 shadow-sm border border-gray-100">
          <View className="flex-row items-center px-5 py-5 border-b border-gray-50">
            <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
              <FontAwesome6 name="pen" size={14} color="#0D9488" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-1">Judul Pengeluaran</Text>
              <TextInput 
                placeholder="Misal: Makan Siang"
                placeholderTextColor="#C7C7CC"
                className="text-gray-800 text-base font-semibold"
                value={title}
                onChangeText={setTitle}
              />
            </View>
          </View>
          <View className="flex-row items-center px-5 py-5">
            <View className="w-10 h-10 bg-red-50 rounded-full justify-center items-center mr-3">
              <FontAwesome6 name="rupiah-sign" size={16} color="#dc2626" />
            </View>
            <View className="flex-1">
              <Text className="text-gray-400 text-xs mb-1">Nominal</Text>
              <TextInput 
                placeholder="0"
                placeholderTextColor="#C7C7CC"
                keyboardType="numeric"
                className="text-red-600 text-2xl font-bold"
                value={amount}
                onChangeText={setAmount}
              />
            </View>
          </View>
        </View>

        {/* --- PILIH KATEGORI --- */}
        <Text className="text-gray-800 text-lg font-bold mb-4 ml-1">Kategori</Text>
        <View className="flex-row flex-wrap justify-between">
          {filteredCategories?.map((cat) => (
            <TouchableOpacity 
              key={cat.id}
              onPress={() => setCategoryId(cat.id)}
              activeOpacity={0.7}
              className={`w-[48%] bg-white p-5 rounded-3xl mb-4 items-center shadow-sm border-2 ${categoryId === cat.id ? 'border-teal-500' : 'border-transparent'}`}
            >
              <View className={`w-14 h-14 rounded-2xl items-center justify-center mb-3 ${categoryId === cat.id ? 'bg-teal-600' : 'bg-gray-100'}`}>
                <FontAwesome6 name={(cat.icon || 'circle-question') as any} size={20} color={categoryId === cat.id ? 'white' : '#6B7280'} />
              </View>
              <Text className={`text-sm font-bold text-center ${categoryId === cat.id ? 'text-teal-700' : 'text-gray-500'}`}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- TOMBOL SIMPAN --- */}
        <TouchableOpacity 
          onPress={handleSave}
          disabled={isPending}
          activeOpacity={0.8}
          className={`w-full py-4 rounded-2xl items-center mt-2 mb-6 ${isPending ? 'bg-gray-400' : 'bg-teal-600'}`}
        >
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Simpan Pengeluaran</Text>
          )}
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
import { useCategories, useUpdateTransaction } from "@/api/useTransactions";
import { FontAwesome6 } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditTransactionScreen() {
  const router = useRouter();
  const { transaction } = useLocalSearchParams<{ transaction: string }>();
  
  const initialData = transaction ? JSON.parse(transaction) : null;
  
  const [title, setTitle] = useState(initialData?.title || '');
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '');
  const [categoryId, setCategoryId] = useState<number | null>(initialData?.category_id || null);
  const [date, setDate] = useState(initialData?.transaction_date || new Date().toISOString().split('T')[0]);
  const type = initialData?.type || 'expense';

  const { mutate: updateTransaction, isPending } = useUpdateTransaction();
  const { data: categories=[], isLoading: isLoadingCategories } = useCategories();
  
  if (!initialData) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <Text className="text-gray-500">Data transaksi tidak ditemukan</Text>
      </SafeAreaView>
    );
  }

  if(isLoadingCategories){
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator color="#0D9488" />
      </SafeAreaView>
    );
  }
  
  const filteredCategories = categories?.filter(cat => cat.type === type);
  
  const handleSave = async () => {
    if (!title || !amount || !categoryId) {
      Alert.alert('Perhatian', 'Mohon lengkapi semua data transaksi.');
      return;
    }

    updateTransaction(
      {
        id: initialData.id,
        data: {
          title,
          amount: parseFloat(amount),
          type,
          category_id: categoryId,
          transaction_date: date,
        }
      },
      {
        onSuccess: () => {
          Alert.alert('Berhasil', 'Transaksi berhasil diperbarui!', [
            { 
              text: 'OK', 
              onPress: () => {
                router.back(); 
              } 
            }
          ]);
        },
        onError: (error: any) => {
          const msg = error.response?.data?.message || 'Gagal memperbarui transaksi.';
          Alert.alert('Error', msg);
        }
      }
    );
  };

  const isIncome = type === 'income';

  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F7]">
      {/* Header */}
      <View className="flex-row items-center px-5 py-4 bg-white border-b border-gray-50">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
          <FontAwesome6 name="chevron-left" size={18} color="#0D9488" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">Edit Transaksi</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="px-6 pt-6">

          {/* --- INPUT GROUP --- */}
          <View className="bg-white rounded-3xl overflow-hidden mb-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center px-5 py-5 border-b border-gray-50">
              <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="pen" size={14} color="#0D9488" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-xs mb-1">Judul</Text>
                <TextInput 
                  placeholder="Misal: Makan Siang"
                  placeholderTextColor="#C7C7CC"
                  className="text-gray-800 text-base font-semibold"
                  value={title}
                  onChangeText={setTitle}
                />
              </View>
            </View>
            <View className="flex-row items-center px-5 py-5 border-b border-gray-50">
              <View className={`w-10 h-10 rounded-full justify-center items-center mr-3 ${isIncome ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <FontAwesome6 name="rupiah-sign" size={16} color={isIncome ? '#059669' : '#dc2626'} />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-xs mb-1">Nominal</Text>
                <TextInput 
                  placeholder="0"
                  placeholderTextColor="#C7C7CC"
                  keyboardType="numeric"
                  className={`text-2xl font-bold ${isIncome ? 'text-emerald-600' : 'text-red-600'}`}
                  value={amount}
                  onChangeText={setAmount}
                />
              </View>
            </View>
            <View className="flex-row items-center px-5 py-5">
              <View className="w-10 h-10 bg-teal-50 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="calendar" size={14} color="#0D9488" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-xs mb-1">Tanggal (YYYY-MM-DD)</Text>
                <TextInput 
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#C7C7CC"
                  className="text-gray-800 text-base font-semibold"
                  value={date}
                  onChangeText={setDate}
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
              <Text className="text-white font-bold text-lg">Simpan Perubahan</Text>
            )}
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

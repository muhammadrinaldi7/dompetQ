// app/(tabs)/index.tsx
import { useTransactions } from '@/api/useTransactions';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// Interface untuk data transaksi dari API
export default function HomeScreen() {
  const router = useRouter();
// 2. Panggil Hook-nya. Sesederhana ini!
  // Anda tidak perlu lagi import 'api', tidak perlu menulis '/transactions', dan tidak perlu setup useQuery.
  const { 
    data: transactions = [], 
    isLoading, 
    isRefetching, 
    refetch 
  } = useTransactions(); 

  // --- LOGIKA KALKULASI DATA ---
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, current) => sum + current.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, current) => sum + current.amount, 0);

  const currentBalance = totalIncome - totalExpense;
  // Format Rupiah
  const formatRp = (angka: number) => {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }
  return (
   <ScrollView 
      className="flex-1 bg-[#F2F2F7]"
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
    >
      <View className="px-6 pt-6 pb-20">
        
        {/* --- KARTU SALDO UTAMA (iOS Style Card) --- */}
        <View className="bg-[#007AFF] rounded-3xl p-6 shadow-sm mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <View className="flex-row items-center">
              <View className="bg-white/20 rounded-full p-2 mr-3">
                <FontAwesome6 name="wallet" size={16} color="white" />
              </View>
              <Text className="text-blue-100 text-sm font-medium">Total Saldo Aktif</Text>
            </View>
            <TouchableOpacity className='' onPress={()=>refetch()}><FontAwesome6 name="rotate-right" size={16} color="white" /></TouchableOpacity>
          </View>
          <Text className="text-white text-4xl font-bold mb-6">{formatRp(currentBalance)}</Text>

          <View className="flex-row justify-between pt-4 border-t border-blue-400/30">
            {/* Pemasukan */}
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-white/20 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="arrow-down" size={14} color="#4ade80" />
              </View>
              <View>
                <Text className="text-blue-100 text-xs">Pemasukan</Text>
                <Text className="text-white font-semibold text-base">{formatRp(totalIncome)}</Text>
              </View>
            </View>

            {/* Pengeluaran */}
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-white/20 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="arrow-up" size={14} color="#f87171" />
              </View>
              <View>
                <Text className="text-blue-100 text-xs">Pengeluaran</Text>
                <Text className="text-white font-semibold text-base">{formatRp(totalExpense)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* --- HEADER TRANSAKSI TERBARU --- */}
        <View className="flex-row justify-between items-end mb-4">
          <Text className="text-xl font-bold text-black">Transaksi Terbaru</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
            <Text className="text-[#007AFF] font-medium text-sm">Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {/* --- LIST TRANSAKSI (Maksimal 5) --- */}
        <View className="bg-white rounded-2xl p-4 shadow-sm">
          {transactions.length === 0 ? (
            <View className="py-6 items-center">
              <Text className="text-gray-400 text-center">Belum ada transaksi.</Text>
            </View>
          ) : (
            transactions.slice(0, 5).map((item, index) => {
              const isIncome = item.type === 'income';
              const isLast = index === Math.min(transactions.length, 5) - 1;

              return (
                <View 
                  key={item.id} 
                  className={`flex-row justify-between items-center py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}
                >
                  <View className="flex-row items-center flex-1">
                    {/* Icon Kategori */}
                    <View className={`w-12 h-12 rounded-xl justify-center items-center mr-4 ${isIncome ? 'bg-green-100' : 'bg-red-100'}`}>
                      <FontAwesome6 
                        name={item.category?.icon || 'circle'} 
                        size={20} 
                        color={isIncome ? '#16a34a' : '#dc2626'} 
                      />
                    </View>
                    {/* Info */}
                    <View className="flex-1 pr-4">
                      <Text className="text-black font-semibold text-base truncate">{item.title}</Text>
                      <Text className="text-gray-400 text-xs mt-1">{item.date}</Text>
                    </View>
                  </View>
                  {/* Nominal */}
                  <Text className={`font-bold text-base ${isIncome ? 'text-green-600' : 'text-black'}`}>
                    {isIncome ? '+' : '-'} {formatRp(item.amount)}
                  </Text>
                </View>
              );
            })
          )}
        </View>

      </View>
    </ScrollView>
  );
}
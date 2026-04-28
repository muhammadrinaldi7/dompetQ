// app/(tabs)/index.tsx
import { useBudgets, useTransactions } from '@/api/useTransactions';
import { useWallets } from '@/api/useWallets';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const CHART_COLORS = ['#0D9488', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6', '#EC4899', '#10B981', '#F97316'];

export default function HomeScreen() {
  const router = useRouter();
  const currentMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

  const { 
    data: transactions = [], 
    isLoading, 
    isRefetching, 
    refetch 
  } = useTransactions(); 

  const { data: wallets = [],refetch: refetchWallets } = useWallets();

  const { data: budgets = [] } = useBudgets(currentMonth);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, current) => sum + current.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, current) => sum + current.amount, 0);

  const currentBalance = totalIncome - totalExpense;

  const formatRp = (angka: number) => {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Aggregate expenses by category for donut chart
  const chartData = useMemo(() => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const categoryMap: Record<string, { name: string; total: number }> = {};
    
    expenseTransactions.forEach(t => {
      const catName = t.category?.name || 'Lainnya';
      if (!categoryMap[catName]) {
        categoryMap[catName] = { name: catName, total: 0 };
      }
      categoryMap[catName].total += t.amount;
    });

    return Object.values(categoryMap)
      .sort((a, b) => b.total - a.total)
      .map((item, index) => ({
        value: item.total,
        color: CHART_COLORS[index % CHART_COLORS.length],
        label: item.name,
      }));
  }, [transactions]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator size="large" color="#0D9488" />
      </View>
    );
  }

  return (
   <ScrollView 
      className="flex-1 bg-[#F2F2F7]"
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#0D9488" />}
    >
      <View className="px-6 pt-6 pb-20">
        
        {/* --- KARTU SALDO UTAMA --- */}
        <View className="w-full flex flex-row gap-4 overflow-auto">
        {wallets.length > 0 ? 
        (
        wallets.map((walet,index)=>(
          <View key={index} className="bg-gray-900 rounded-3xl w-[99%] p-6 shadow-xl mb-6 relative overflow-hidden">
          <View className="absolute -right-10 -top-10 w-32 h-32 bg-teal-500/10 rounded-full" />
          <View className="absolute -bottom-8 -left-8 w-24 h-24 bg-teal-500/15 rounded-full" />
          
          <View className="flex-row justify-between items-center mb-4 relative z-10">
            <View className="flex-row items-center">
              <View className="bg-teal-500/20 rounded-full p-2.5 mr-3">
                <FontAwesome6 name="wallet" size={14} color="#2DD4BF" />
              </View>
              <Text className="text-gray-400 text-sm font-medium">Total Saldo</Text>
            </View>
            <TouchableOpacity onPress={() => refetch()} className="p-2">
              <FontAwesome6 name="rotate-right" size={14} color="#6B7280" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-white text-3xl font-extrabold mb-6 relative z-10">{formatRp(walet.balance)}</Text>

          <View className="flex-row pt-4 border-t border-gray-700/40 relative z-10">
            <View className="flex-row items-center flex-1">
              <View className="w-8 h-8 bg-emerald-500/20 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="arrow-down" size={11} color="#34D399" />
              </View>
              <View>
                <Text className="text-gray-500 text-xs">Pemasukan</Text>
                <Text className="text-white font-bold text-sm">{formatRp(totalIncome)}</Text>
              </View>
            </View>
            <View className="w-px h-8 bg-gray-700/40 mx-3" />
            <View className="flex-row items-center flex-1">
              <View className="w-8 h-8 bg-red-500/20 rounded-full justify-center items-center mr-3">
                <FontAwesome6 name="arrow-up" size={11} color="#F87171" />
              </View>
              <View>
                <Text className="text-gray-500 text-xs">Pengeluaran</Text>
                <Text className="text-white font-bold text-sm">{formatRp(totalExpense)}</Text>
              </View>
            </View>
          </View>
          </View>
        ))
        ):
        (
          <View className="bg-gray-900 rounded-3xl p-6 shadow-xl mb-6 relative overflow-hidden">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white text-2xl font-bold">Tidak Ada Wallet di temukan</Text>
            </View>
          </View>
        )}
        </View>
        {/* --- BUDGET PER KATEGORI --- */}
        {budgets.length > 0 && (
          <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-gray-800">Budget Bulan Ini</Text>
              <TouchableOpacity onPress={() => router.push('/set-budget')}>
                <Text className="text-teal-600 font-bold text-sm">Atur</Text>
              </TouchableOpacity>
            </View>

            {budgets.map((budget, index) => {
              const percentage = budget.budget_amount > 0 ? (budget.spent / budget.budget_amount) * 100 : 0;
              const clampedPercentage = Math.min(percentage, 100);
              const barColor = percentage > 90 ? '#EF4444' : percentage > 70 ? '#F59E0B' : '#0D9488';
              const isLast = index === budgets.length - 1;

              return (
                <View key={budget.id} className={`${!isLast ? 'mb-4 pb-4 border-b border-gray-50' : ''}`}>
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="flex-row items-center flex-1">
                      <View className="w-8 h-8 bg-gray-100 rounded-xl justify-center items-center mr-2.5">
                        <FontAwesome6 name={(budget.category_icon || 'circle') as any} size={12} color="#6B7280" />
                      </View>
                      <Text className="text-gray-700 text-sm font-semibold" numberOfLines={1}>{budget.category_name}</Text>
                    </View>
                    <Text className="text-gray-500 text-xs font-medium">
                      {formatRp(budget.spent)} / {formatRp(budget.budget_amount)}
                    </Text>
                  </View>
                  {/* Progress Bar */}
                  <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <View 
                      className="h-full rounded-full" 
                      style={{ width: `${clampedPercentage}%`, backgroundColor: barColor }} 
                    />
                  </View>
                  <Text className="text-right text-xs font-bold mt-1" style={{ color: barColor }}>
                    {percentage.toFixed(0)}%
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        {/* Tombol Atur Budget jika belum ada */}
        {budgets.length === 0 && (
          <TouchableOpacity 
            onPress={() => router.push('/set-budget')}
            activeOpacity={0.7}
            className="bg-white rounded-3xl p-5 shadow-sm border border-dashed border-teal-300 mb-6 items-center"
          >
            <FontAwesome6 name="bullseye" size={24} color="#0D9488" />
            <Text className="text-teal-700 font-bold text-sm mt-2">Atur Budget Bulanan</Text>
            <Text className="text-gray-400 text-xs mt-1">Kontrol pengeluaran per kategori</Text>
          </TouchableOpacity>
        )}

        {/* --- HEADER TRANSAKSI TERBARU --- */}
        <View className="flex-row justify-between items-end mb-4 px-1">
          <Text className="text-lg font-bold text-gray-800">Transaksi Terbaru</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
            <Text className="text-teal-600 font-bold text-sm">Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {/* --- LIST TRANSAKSI --- */}
        <View className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100">
          {transactions.length === 0 ? (
            <View className="py-10 items-center">
              <FontAwesome6 name="inbox" size={32} color="#D1D5DB" />
              <Text className="text-gray-400 text-center mt-3 font-medium">Belum ada transaksi.</Text>
            </View>
          ) : (
            transactions.slice(0, 5).map((item, index) => {
              const isIncome = item.type === 'income';
              const isLast = index === Math.min(transactions.length, 5) - 1;

              return (
                <TouchableOpacity 
                  key={item.id} 
                  activeOpacity={0.7}
                  onPress={() => router.push('/(tabs)/history')}
                  className={`flex-row justify-between items-center p-3 ${!isLast ? 'border-b border-gray-50' : ''}`}
                >
                  <View className="flex-row items-center flex-1">
                    <View className={`w-11 h-11 rounded-2xl justify-center items-center mr-3 ${isIncome ? 'bg-emerald-50' : 'bg-red-50'}`}>
                      <FontAwesome6 
                        name={item.category?.icon || 'circle'} 
                        size={16} 
                        color={isIncome ? '#059669' : '#dc2626'} 
                      />
                    </View>
                    <View className="flex-1 pr-4">
                      <Text className="text-gray-800 font-bold text-sm">{item.title}</Text>
                      <Text className="text-gray-400 text-xs mt-0.5">{item.category?.name || 'Lainnya'} • {item.transaction_date}</Text>
                    </View>
                  </View>
                  <Text className={`font-bold text-sm ${isIncome ? 'text-emerald-600' : 'text-gray-800'}`}>
                    {isIncome ? '+' : '-'}{formatRp(item.amount)}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

      </View>
    </ScrollView>
  );
}
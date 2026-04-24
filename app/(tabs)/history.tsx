import { useTransactions } from '@/api/useTransactions';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';

export default function HistoryScreen() {
  const { data: transactions = [], isLoading } = useTransactions();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator color="#007AFF" />
      </View>
    );
  }

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };
  const [filterType, setFilterType] = React.useState('all');
  
  return (
    <View className="flex-1 bg-[#F2F2F7]">
      <View className="flex-row">
        <Button title="Semua" onPress={() => setFilterType('all')} />
        <Button title="Pemasukan" onPress={() => setFilterType('income')} />
        <Button title="Pengeluaran" onPress={() => setFilterType('expense')} />
      </View>
      {/* Summary Section */}
      <View className="bg-white px-6 py-5 border-b border-gray-100 shadow-sm flex-row justify-between items-center mb-2">
        <View className="flex-1">
          <Text className="text-gray-500 text-xs font-semibold mb-1 uppercase">Total Pemasukan</Text>
          <Text className="text-green-600 font-bold text-base">{formatCurrency(totalIncome)}</Text>
        </View>
        <View className="w-px h-10 bg-gray-200 mx-4" />
        <View className="flex-1">
          <Text className="text-gray-500 text-xs font-semibold mb-1 uppercase text-right">Total Pengeluaran</Text>
          <Text className="text-red-600 font-bold text-base text-right">{formatCurrency(totalExpense)}</Text>
        </View>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-20">
            <FontAwesome name="inbox" size={48} color="#D1D5DB" />
            <Text className="text-gray-400 mt-4 font-medium text-base">Belum ada transaksi</Text>
          </View>
        }
        renderItem={({ item }) => {
          const isIncome = item.type === 'income';
          return (
            <View className="bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100 flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${isIncome ? 'bg-green-100' : 'bg-red-100'}`}>
                  <FontAwesome 
                    name={isIncome ? 'arrow-down' : 'arrow-up'} 
                    size={20} 
                    color={isIncome ? '#16a34a' : '#dc2626'} 
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 font-bold text-base" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="text-gray-400 text-xs mt-1">
                    {formatDate(item.transaction_date)}
                  </Text>
                </View>
              </View>
              <View className="ml-2">
                <Text className={`font-bold text-base ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
                  {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                </Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

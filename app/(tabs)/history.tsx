import { useDeleteTransaction, useTransactions } from '@/api/useTransactions';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

type FilterType = 'all' | 'income' | 'expense';

export default function HistoryScreen() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('all');
  
  const monthParam = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  
  const { data: transactions = [], isLoading } = useTransactions({ month: monthParam });
  const { mutate: deleteTransaction } = useDeleteTransaction();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSearchQuery('');
    setFilterType('all');
  };
  
  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSearchQuery('');
    setFilterType('all');
  };

  const monthName = currentDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  // Filtered & searched transactions
  const filteredTransactions = useMemo(() => {
    let result = transactions;
    
    // Filter by type
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }
    
    // Search by title
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(query) ||
        (t.category?.name || '').toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [transactions, filterType, searchQuery]);

  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const totalExpense = filteredTransactions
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

  const confirmDelete = (id: number) => {
    Alert.alert('Konfirmasi Hapus', 'Apakah Anda yakin ingin menghapus transaksi ini?', [
      { text: 'Batal', style: 'cancel' },
      { 
        text: 'Hapus', 
        style: 'destructive',
        onPress: () => {
          deleteTransaction(id, {
            onSuccess: () => Alert.alert('Berhasil', 'Transaksi telah dihapus'),
            onError: () => Alert.alert('Error', 'Gagal menghapus transaksi')
          });
        }
      }
    ]);
  };

  const renderRightActions = (item: any) => {
    return (
      <View className="flex-row items-center mb-3">
        <TouchableOpacity 
          className="bg-teal-600 justify-center items-center w-16 h-full rounded-l-2xl ml-2"
          onPress={() => router.push({ pathname: '/edit-transaction', params: { transaction: JSON.stringify(item) } })}
        >
          <FontAwesome6 name="pen" size={16} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-red-500 justify-center items-center w-16 h-full rounded-r-2xl"
          onPress={() => confirmDelete(item.id)}
        >
          <FontAwesome6 name="trash" size={16} color="white" />
        </TouchableOpacity>
      </View>
    );
  };

  const filterChips: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'income', label: 'Pemasukan' },
    { key: 'expense', label: 'Pengeluaran' },
  ];

  return (
    <View className="flex-1 bg-[#F2F2F7]">
      
      {/* Month Navigator */}
      <View className="bg-white flex-row items-center justify-between px-6 py-4 border-b border-gray-50">
        <TouchableOpacity onPress={handlePrevMonth} className="w-9 h-9 rounded-full bg-gray-100 justify-center items-center">
          <FontAwesome6 name="chevron-left" size={12} color="#4B5563" />
        </TouchableOpacity>
        <Text className="font-bold text-base text-gray-800">{monthName}</Text>
        <TouchableOpacity onPress={handleNextMonth} className="w-9 h-9 rounded-full bg-gray-100 justify-center items-center">
          <FontAwesome6 name="chevron-right" size={12} color="#4B5563" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="bg-white px-6 py-3 border-b border-gray-50">
        <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-2.5">
          <FontAwesome6 name="magnifying-glass" size={14} color="#9CA3AF" />
          <TextInput
            placeholder="Cari transaksi..."
            placeholderTextColor="#9CA3AF"
            className="flex-1 ml-3 text-gray-800 text-sm"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <FontAwesome6 name="xmark" size={14} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Chips */}
      <View className="bg-white px-6 py-3 border-b border-gray-50 flex-row">
        {filterChips.map((chip) => (
          <TouchableOpacity
            key={chip.key}
            onPress={() => setFilterType(chip.key)}
            activeOpacity={0.7}
            className={`px-4 py-2 rounded-full mr-2 ${filterType === chip.key ? 'bg-teal-600' : 'bg-gray-100'}`}
          >
            <Text className={`text-xs font-bold ${filterType === chip.key ? 'text-white' : 'text-gray-500'}`}>
              {chip.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Section */}
      <View className="bg-white px-6 py-4 border-b border-gray-50 flex-row justify-between items-center mb-2">
        <View className="flex-1">
          <Text className="text-gray-400 text-xs font-semibold mb-1">Pemasukan</Text>
          <Text className="text-emerald-600 font-bold text-base">{formatCurrency(totalIncome)}</Text>
        </View>
        <View className="w-px h-8 bg-gray-100 mx-4" />
        <View className="flex-1">
          <Text className="text-gray-400 text-xs font-semibold mb-1 text-right">Pengeluaran</Text>
          <Text className="text-red-500 font-bold text-base text-right">{formatCurrency(totalExpense)}</Text>
        </View>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0D9488" />
        </View>
      ) : (
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center py-20">
              <FontAwesome6 name="inbox" size={40} color="#D1D5DB" />
              <Text className="text-gray-400 mt-4 font-medium text-base">
                {searchQuery ? 'Tidak ditemukan' : 'Belum ada transaksi di bulan ini'}
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const isIncome = item.type === 'income';
            return (
              <Swipeable renderRightActions={() => renderRightActions(item)}>
                <View className="bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100 flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <View className={`w-11 h-11 rounded-2xl items-center justify-center mr-3 ${isIncome ? 'bg-emerald-50' : 'bg-red-50'}`}>
                      <FontAwesome6 
                        name={isIncome ? 'arrow-down' : 'arrow-up'} 
                        size={16} 
                        color={isIncome ? '#059669' : '#dc2626'} 
                      />
                    </View>
                    <View className="flex-1 pr-2">
                      <Text className="text-gray-800 font-bold text-sm" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text className="text-gray-400 text-xs mt-0.5">
                        {item.category?.name || 'Lainnya'} • {formatDate(item.transaction_date)}
                      </Text>
                    </View>
                  </View>
                  <View className="ml-2">
                    <Text className={`font-bold text-sm ${isIncome ? 'text-emerald-600' : 'text-red-500'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                    </Text>
                  </View>
                </View>
              </Swipeable>
            );
          }}
        />
      )}
    </View>
  );
}

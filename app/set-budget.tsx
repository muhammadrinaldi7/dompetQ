import { useCategories, useSetBudget, useBudgets } from '@/api/useTransactions';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SetBudgetScreen() {
  const router = useRouter();
  const currentMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const monthLabel = new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  const { data: categories = [], isLoading: isLoadingCategories } = useCategories();
  const { data: budgets = [], isLoading: isLoadingBudgets } = useBudgets(currentMonth);
  const { mutate: setBudget, isPending } = useSetBudget();

  // Local state for budget amounts per category
  const [amounts, setAmounts] = useState<Record<number, string>>({});

  // Initialize amounts from existing budgets
  React.useEffect(() => {
    if (budgets.length > 0) {
      const initialAmounts: Record<number, string> = {};
      budgets.forEach(b => {
        initialAmounts[b.category_id] = b.budget_amount.toString();
      });
      setAmounts(prev => ({ ...initialAmounts, ...prev }));
    }
  }, [budgets]);

  const expenseCategories = categories.filter(cat => cat.type === 'expense');

  const handleSave = (categoryId: number) => {
    const amount = parseFloat(amounts[categoryId] || '0');
    if (amount <= 0) {
      Alert.alert('Perhatian', 'Nominal budget harus lebih dari 0.');
      return;
    }

    setBudget(
      { category_id: categoryId, amount, month: currentMonth },
      {
        onSuccess: () => {
          Alert.alert('Berhasil', 'Budget berhasil disimpan!');
        },
        onError: () => {
          Alert.alert('Error', 'Gagal menyimpan budget.');
        }
      }
    );
  };

  const formatRp = (angka: number) => {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  if (isLoadingCategories || isLoadingBudgets) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#F2F2F7]">
        <ActivityIndicator color="#0D9488" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F7]">
      {/* Header */}
      <View className="flex-row items-center px-5 py-4 bg-white border-b border-gray-50">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-2">
          <FontAwesome6 name="chevron-left" size={18} color="#0D9488" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-lg font-bold text-gray-800">Atur Budget</Text>
          <Text className="text-gray-400 text-xs">{monthLabel}</Text>
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        <Text className="text-gray-500 text-sm mb-4">
          Tetapkan batas pengeluaran per kategori untuk bulan ini. Budget yang telah terpakai akan ditampilkan di Dashboard.
        </Text>

        {expenseCategories.map((cat) => {
          const existingBudget = budgets.find(b => b.category_id === cat.id);
          const currentAmount = amounts[cat.id] || '';

          return (
            <View key={cat.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-4">
              <View className="flex-row items-center mb-3">
                <View className="w-10 h-10 bg-teal-50 rounded-2xl justify-center items-center mr-3">
                  <FontAwesome6 name={(cat.icon || 'circle-question') as any} size={16} color="#0D9488" />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-800 text-base font-bold">{cat.name}</Text>
                  {existingBudget && (
                    <Text className="text-gray-400 text-xs mt-0.5">
                      Terpakai: {formatRp(existingBudget.spent)} dari {formatRp(existingBudget.budget_amount)}
                    </Text>
                  )}
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="flex-1 flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 mr-3">
                  <Text className="text-gray-400 text-sm font-medium mr-2">Rp</Text>
                  <TextInput
                    placeholder="0"
                    placeholderTextColor="#D1D5DB"
                    keyboardType="numeric"
                    className="flex-1 text-gray-800 text-base font-bold"
                    value={currentAmount}
                    onChangeText={(text) => setAmounts(prev => ({ ...prev, [cat.id]: text }))}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => handleSave(cat.id)}
                  disabled={isPending}
                  activeOpacity={0.7}
                  className="bg-teal-600 w-12 h-12 rounded-2xl justify-center items-center"
                >
                  {isPending ? (
                    <ActivityIndicator color="white" size="small" />
                  ) : (
                    <FontAwesome6 name="check" size={16} color="white" />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

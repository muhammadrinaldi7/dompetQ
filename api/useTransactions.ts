// src/hooks/useTransactions.ts

import { useFetch } from "@/hooks/useApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "./axiosClient";

// Definisikan bentuk data dari Laravel di sini agar bisa dipakai di seluruh aplikasi
export interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: { name: string; icon: string };
  date: string;
  transaction_date: string;
}
interface TransactionPayload {
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category_id: number;
  transaction_date: string;
}

interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
  icon: string;
}

// Hook khusus untuk daftar transaksi
export const useTransactions = (params?: { type?: 'income' | 'expense'; month?: string }) => {
  // Panggil generic hook kita
  // <Transaction[]> memastikan data yang dikembalikan selalu berupa array dari Transaction
  return useFetch<Transaction[]>(['transactions'], '/transactions', params);
};

// Hook khusus untuk mengambil kategori
export const useCategories = () => {
  return useFetch<Category[]>(['categories'], '/categories');
}

// Hook khusus untuk MENAMBAH transaksi
export const useAddTransaction = () => {
  // Panggil queryClient untuk mengakses memori cache TanStack
  const queryClient = useQueryClient();

  return useMutation({
    // mutationFn adalah fungsi yang menembak ke API Laravel
    mutationFn: async (newTransaction: TransactionPayload) => {
      const response = await axiosClient.post('/transactions', newTransaction);
      return response.data;
    },
    
    // onSuccess akan otomatis berjalan JIKA API Laravel merespons sukses (200/201)
    onSuccess: () => {
      // INI DIA SIHIRNYA! 🌟
      // Kita suruh TanStack untuk membuang cache 'transactions' lama
      // sehingga semua layar yang memakai useQuery(['transactions']) akan otomatis me-refresh datanya!
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};
// src/hooks/useApi.ts
import axiosClient from '@/api/axiosClient';
import { useQuery } from '@tanstack/react-query';


/**
 * Custom Hook dinamis untuk memanggil API GET.
 * @param queryKey - Array unik untuk nama cache (misal: ['transactions'])
 * @param endpoint - URL endpoint Laravel (misal: '/transactions')
 * @param params - Parameter query string opsional (misal: { type: 'income' })
 */
export function useFetch<T>(queryKey: any[], endpoint: string, params?: object) {
  return useQuery({
    // queryKey akan mendeteksi perubahan params secara otomatis.
    // Jika params berubah (misal dari 'income' ke 'expense'), API akan otomatis dipanggil ulang!
    queryKey: [...queryKey, params], 
    queryFn: async () => {
      const response = await axiosClient.get(endpoint, { params });
      console.log("Response: ", response);
      return response.data.data as T; // Type Casting sesuai generic <T>
    },
  });
}
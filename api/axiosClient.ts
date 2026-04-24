import { useAuthStore } from '@/store/useAuthStore';
import axios from 'axios';

// Ingat: Gunakan IP Lokal komputer Anda jika menggunakan backend lokal (misal Laravel)
// Ponsel tidak bisa membaca localhost[cite: 38, 39].
const axiosClient = axios.create({
  baseURL: 'http://192.168.0.104:8000/api',
  // baseURL: 'https://rndev.my.id/api',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Timeout 10 detik
});

axiosClient.interceptors.request.use(
 (config) => {
    // 1. Ambil token langsung dari Zustand Store!
    // Kita pakai .getState() karena kita berada di luar komponen React
    const token = useAuthStore.getState().token;

    // 2. Jika token ada, sisipkan ke dalam Header Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 2. RESPONSE INTERCEPTOR (Menangkap Error 401 - BARU!)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Sesi kedaluwarsa. Menghapus token...');
      // 1. Cukup hapus token dari Zustand. Jangan lakukan routing di sini!
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
export default axiosClient;
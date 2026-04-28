import { useFetch } from "@/hooks/useApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "./axiosClient";

interface Wallet {
    id: number;
    user_id: number;
    name: string;
    balance: number;
    icon: string;
    user: {
        name: string;
    };
}

interface WalletPayload {
    name: string;
    balance: number;
    icon: string;
}

export const useWallets = () => {
  return useFetch<Wallet[]>(['wallets'], '/wallets');
};

export const useCreateWallet = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newWallet: WalletPayload) => {
      const response = await axiosClient.post('/wallets', newWallet);
      console.log("Response: ", response);
      return response.data;
    },
 
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallets'] });
    },
  });
}
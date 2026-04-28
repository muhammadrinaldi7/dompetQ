import { useCreateWallet } from "@/api/useWallets";
import { FontAwesome6 } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddWalletScreen(){
   const WALLET_COLORS = ['#00a5cf', '#4c2a86', '#118ee9', '#ee4d2d', '#20c997', '#333333'];
   const [walletName, setWalletName] = useState('');
  const [balance, setBalance] = useState('');
  const [selectedColor, setSelectedColor] = useState(WALLET_COLORS[0]);

  const { mutateAsync: createWallet, isPending } = useCreateWallet();

    const handleSave = async () => {
        await createWallet({
            name: walletName,
            balance: Number(balance),
            icon: selectedColor,
        });
        router.replace('/wallets');
    };
    
    return(
        <SafeAreaView className="flex-1 bg-[#F2F2F7]">
                {/* Header Bar */}
                <View className="flex-row items-center px-6 py-4">
                    <TouchableOpacity onPress={() => router.replace('/wallets')} className="p-2 -ml-2 mr-2">
                        <FontAwesome6 name="chevron-left" size={18} color="#0D9488" />
                    </TouchableOpacity>
                    <Text className="text-lg font-bold text-gray-800">Tambah Dompet</Text>
                </View>
            <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 40 }}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="bg-white p-6 rounded-[20px] shadow-md elevation-4 my-5"
            >
                <Text className="text-xl font-bold text-gray-800 mb-5 text-center">
                    Tambah E-Wallet
                </Text>

                {/* Field: Nama Wallet */}
                <View className="mb-4">
                    <Text className="text-sm font-semibold text-gray-600 mb-2">Nama Wallet</Text>
                    <TextInput
                    className="border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-800 bg-gray-50"
                    placeholder="Contoh: GoPay, OVO, Rekening BCA"
                    placeholderTextColor="#999"
                    value={walletName}
                    onChangeText={setWalletName}
                    />
                </View>

                {/* Field: Saldo */}
                <View className="mb-4">
                    <Text className="text-sm font-semibold text-gray-600 mb-2">Saldo Awal</Text>
                    <TextInput
                    className="border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-800 bg-gray-50"
                    placeholder="Contoh: 1500000"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={balance}
                    onChangeText={setBalance}
                    />
                </View>

                {/* Field: Warna */}
                <View className="mb-4">
                    <Text className="text-sm font-semibold text-gray-600 mb-2">Warna Kartu</Text>
                    <View className="flex-row justify-between mt-1">
                    {WALLET_COLORS.map((color, index) => (
                        <TouchableOpacity
                        key={index}
                        className={`w-10 h-10 rounded-full border-2 ${
                            selectedColor === color ? 'border-gray-800 scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color }} // Gunakan inline style untuk dinamis hex
                        onPress={() => setSelectedColor(color)}
                        />
                    ))}
                    </View>
                </View>

                {/* Tombol Simpan */}
                <TouchableOpacity 
                    className="bg-[#118ee9] py-4 rounded-xl items-center mt-2" 
                    onPress={handleSave}
                    disabled={isPending}
                >
                    <Text className="text-white text-base font-bold">{isPending ? 'Menyimpan...' : 'Simpan Wallet'}</Text>
                </TouchableOpacity>

            </KeyboardAvoidingView>
            </ScrollView>
        </SafeAreaView>
    );
}
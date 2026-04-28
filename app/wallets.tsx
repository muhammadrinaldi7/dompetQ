import { useWallets } from "@/api/useWallets";
import WalletBalanceCard from "@/components/ui/WalletBalanceCard";
import { FontAwesome6 } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WalletScreen(){
    const { data: wallets = [], isLoading } = useWallets();
    if(isLoading){
        return(
            <SafeAreaView className="flex-1 bg-[#F2F2F7]">
                <View className="flex-1 justify-center items-center">
                    <Text>Loading...</Text>
                </View>
            </SafeAreaView>
        );
    }
    return(
        <SafeAreaView className="flex-1 bg-[#F2F2F7]">
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Header Bar */}
                <View className="flex-row items-center px-6 py-4">
                    <TouchableOpacity onPress={() => router.replace('/(tabs)')} className="p-2 -ml-2 mr-2">
                        <FontAwesome6 name="chevron-left" size={18} color="#0D9488" />
                    </TouchableOpacity>
                    <Text className="text-lg font-bold text-gray-800">Dompet</Text>
                </View>
                <View className="items-center gap-2">
                {wallets?.map((wallet, index) => (
                    <WalletBalanceCard 
                    key={index}
                    walletName={wallet.name}
                    balance={`Rp ${wallet.balance.toLocaleString('id-ID', { minimumFractionDigits: 0 })}`}
                    userName={wallet.user?.name}
                    accountNumber={`0812 **** 7890`}
                    backgroundColor={wallet.icon}
                    />
                ))}
                </View>
                <TouchableOpacity onPress={()=>router.replace('/addWallet')} className="bg-teal-50 p-4 text-center justify-center items-center mx-6 border border-teal-100 rounded-full">
                    <Text className="text-teal-600 flex items-center justify-center gap-2 font-bold text-xl">
                        <FontAwesome6 name="wallet" size={14} color="#0D9488" />
                        Tambah Dompet</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
import { FontAwesome6 } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const WalletBalanceCard = ({ 
  walletName = "E-WALLET", 
  balance = "0", 
  userName = "Nama Pengguna", 
  accountNumber = "**** **** 0000",
  backgroundColor = "#333333" 
}) => {
  const [showBalance, setShowBalance] = useState(false);
  return (
    <View style={[styles.card, { backgroundColor }]}>
      
      {/* Bagian Atas: Nama E-Wallet */}
      <View style={styles.topRow}>
        <Text style={styles.walletName}>{walletName} 
            <TouchableOpacity className='ml-4' onPress={() => setShowBalance(!showBalance)}>
                <FontAwesome6 name={showBalance ? "eye-slash" : "eye"} size={18} color="white" />
            </TouchableOpacity>
        </Text>
        
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>Active</Text>
        </View>
      </View>

      {/* Bagian Tengah: Informasi Saldo (Paling Menonjol) */}
      <View style={styles.middleRow}>
        <Text style={styles.balanceLabel}>Total Saldo</Text>
        <Text style={styles.balanceAmount}>{showBalance ? balance : "••••••••"}</Text>
      </View>

      {/* Bagian Bawah: Nama Pengguna & Nomor ID/HP */}
      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.bottomLabel}>NAMA AKUN</Text>
          <Text style={styles.infoText}>{userName}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.bottomLabel}>NO. HANDPHONE / ID</Text>
          <Text style={styles.infoText}>{accountNumber}</Text>
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 380,
    height: 190, // Sedikit lebih pendek dari credit card karena informasinya lebih padat
    borderRadius: 20,
    padding: 24,
    justifyContent: 'space-between',
    elevation: 6, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    marginVertical: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  walletName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 1.5,
  },
  badgeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  middleRow: {
    marginTop: 10,
  },
  balanceLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)', // Garis pemisah tipis
    paddingTop: 12,
    marginTop: 10,
  },
  bottomLabel: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 2,
  },
  infoText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default WalletBalanceCard;
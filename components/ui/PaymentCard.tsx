import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const PaymentCard = ({ 
  bankName = "BRI", 
  cardNumber = "5188 5602 7890 1234", 
  cardHolder = "B.R. ISTAMITRA", 
  expiryDate = "05/22",
  backgroundColor = "#c0c0c0" // Warna default silver
}) => {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      {/* Bagian Atas: Nama Bank / E-Wallet */}
      <View style={styles.topRow}>
        <Text style={styles.bankName}>{bankName}</Text>
      </View>

      {/* Bagian Tengah: Ikon Contactless & Chip */}
      <View style={styles.chipRow}>
        <Text style={styles.contactlessIcon}>))))</Text>
        <View style={styles.chip}>
          <View style={styles.chipLine} />
          <View style={styles.chipLine} />
          <View style={styles.chipLine} />
        </View>
      </View>

      {/* Nomor Kartu */}
      <Text style={styles.cardNumber}>{cardNumber}</Text>

      {/* Bagian Bawah: Nama, Valid Thru, Logo Jaringan */}
      <View style={styles.bottomRow}>
        
        <View style={styles.cardHolderContainer}>
          <Text style={styles.label}>MEMBER SINCE</Text>
          <Text style={styles.cardHolder}>{cardHolder}</Text>
        </View>

        <View style={styles.expiryContainer}>
          <Text style={styles.label}>VALID THRU{"\n"}MONTH/YEAR</Text>
          <Text style={styles.expiry}>{expiryDate}</Text>
        </View>

        {/* Tiruan Logo Mastercard menggunakan View */}
        <View style={styles.networkLogo}>
          <View style={[styles.circle, styles.circleRed]} />
          <View style={[styles.circle, styles.circleOrange]} />
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 340,
    height: 215,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-between',
    elevation: 5, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    marginVertical: 10,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  bankName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    letterSpacing: 2,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  contactlessIcon: {
    fontSize: 20,
    color: '#ffffff',
    opacity: 0.8,
    marginRight: 10,
    transform: [{ rotate: '90deg' }],
  },
  chip: {
    width: 45,
    height: 35,
    backgroundColor: '#ffd700', // Warna emas/perak untuk chip
    borderRadius: 6,
    justifyContent: 'space-evenly',
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#b8860b',
  },
  chipLine: {
    height: 1,
    backgroundColor: '#b8860b',
    width: '100%',
  },
  cardNumber: {
    fontSize: 22,
    color: '#ffffff',
    letterSpacing: 3,
    fontFamily: 'monospace', // Menggunakan monospace agar terlihat seperti angka kartu
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    marginTop: 15,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 10,
  },
  cardHolderContainer: {
    flex: 2,
  },
  expiryContainer: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 8,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 2,
    textAlign: 'center',
  },
  cardHolder: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  expiry: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  networkLogo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    position: 'relative',
    width: 50,
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    position: 'absolute',
  },
  circleRed: {
    backgroundColor: 'rgba(235, 0, 27, 0.9)',
    right: 18,
  },
  circleOrange: {
    backgroundColor: 'rgba(247, 158, 27, 0.9)',
    right: 0,
  },
});

export default PaymentCard;
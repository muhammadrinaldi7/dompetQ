// app/(tabs)/_layout.tsx
import CustomHeader from '@/components/CostumeHeader';
import { useSession } from '@/middleware/ctx';
import { FontAwesome } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Platform, Text } from 'react-native';

export default function TabLayout() {
   const { session, isLoading } = useSession();
     // You can keep the splash screen open, or render a loading screen like we do here.
  if (isLoading) {
    return <Text>Loading...</Text>;
  }
   if (!session) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    return <Redirect href="/login" />;
  }
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#2563eb',
      tabBarInactiveTintColor: '#9ca3af',
      tabBarStyle: {
        height: Platform.OS === 'ios' ? 80 : 65,
        paddingBottom: Platform.OS === 'ios' ? 20 : 10,
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#f3f4f6',
      }
    }}>
      
      {/* 1. Tab Beranda */}
      <Tabs.Screen 
        name="index" 
        options={{
          title: 'Beranda',
          header: () => <CustomHeader title="DompetQ" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={24} color={color} />
          ),
        }} 
      />

      {/* 2. Tab Pemasukan */}
      <Tabs.Screen 
        name="income" 
        options={{
          title: 'Pemasukan',
          header: () => <CustomHeader title="Tambah Pemasukan" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="arrow-down" size={20} color={color} />
          ),
        }} 
      />

      {/* 3. Tab Pengeluaran */}
      <Tabs.Screen 
        name="expenses" 
        options={{
          title: 'Pengeluaran',
          header: () => <CustomHeader title="Tambah Pengeluaran" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="arrow-up" size={20} color={color} />
          ),
        }} 
      />

      {/* 4. Tab Riwayat */}
      <Tabs.Screen 
        name="history" 
        options={{
          title: 'Riwayat',
          header: () => <CustomHeader title="Riwayat Transaksi" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="history" size={20} color={color} />
          ),
        }} 
      />
      
    </Tabs>
  );
}
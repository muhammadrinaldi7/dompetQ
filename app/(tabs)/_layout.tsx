// app/(tabs)/_layout.tsx
import CustomHeader from '@/components/CostumeHeader';
import { useSession } from '@/middleware/ctx';
import { FontAwesome6 } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Platform, Text } from 'react-native';

export default function TabLayout() {
   const { session, isLoading } = useSession();

  if (isLoading) {
    return <Text>Loading...</Text>;
  }
   if (!session) {
    return <Redirect href="/login" />;
  }
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#0D9488',
      tabBarInactiveTintColor: '#9CA3AF',
      tabBarStyle: {
        height: Platform.OS === 'ios' ? 80 : 65,
        paddingBottom: Platform.OS === 'ios' ? 20 : 10,
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#f3f4f6',
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '600',
      },
    }}>
      
      {/* 1. Tab Beranda */}
      <Tabs.Screen 
        name="index" 
        options={{
          title: 'Beranda',
          header: () => <CustomHeader title="DompetQ" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="house" size={20} color={color} />
          ),
        }} 
      />

      {/* 2. Tab Pemasukan */}
      <Tabs.Screen 
        name="income" 
        options={{
          title: 'Pemasukan',
          header: () => <CustomHeader title="Pemasukan" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="arrow-trend-up" size={20} color={color} />
          ),
        }} 
      />

      {/* 3. Tab Pengeluaran */}
      <Tabs.Screen 
        name="expenses" 
        options={{
          title: 'Pengeluaran',
          header: () => <CustomHeader title="Pengeluaran" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="arrow-trend-down" size={20} color={color} />
          ),
        }} 
      />

      {/* 4. Tab Riwayat */}
      <Tabs.Screen 
        name="history" 
        options={{
          title: 'Riwayat',
          header: () => <CustomHeader title="Riwayat" />,
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="clock-rotate-left" size={20} color={color} />
          ),
        }} 
      />
      
    </Tabs>
  );
}
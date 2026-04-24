import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';

interface HeaderProps {
  isLoggedIn: boolean;
  userName?: string;
  avatarUrl?: string;
  onLoginPress?: () => void;
  onProfilePress?: () => void;
}

const Header = ({ 
  isLoggedIn, 
  userName, 
  avatarUrl, 
  onLoginPress = () => {}, 
  onProfilePress = () => {} 
}: HeaderProps) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(-20);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 800 });
    translateY.value = withSpring(0, { damping: 12 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const handlePress = (callback: () => void) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    callback();
  };

  return (
    <Animated.View 
      style={animatedStyle}
      className="flex-row items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800"
    >
      {/* Brand Logo */}
      <View className="flex-row items-center">
        <View className="w-8 h-8 bg-blue-600 rounded-xl items-center justify-center mr-3 shadow-sm shadow-blue-400">
          <Ionicons name="flash" size={18} color="white" />
        </View>
        <View>
          <Text className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            AppAntu<Text className="text-blue-600">.</Text>
          </Text>
          <Text className="text-[10px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest -mt-1">
            Activity Manager
          </Text>
        </View>
      </View>

      {/* Action Section */}
      <View>
        {isLoggedIn ? (
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => handlePress(onProfilePress)}
            className="flex-row items-center bg-gray-50 dark:bg-gray-800 pl-3 pr-1 py-1 rounded-full border border-gray-100 dark:border-gray-700"
          >
            <Text className="text-gray-700 dark:text-gray-200 mr-2 font-semibold text-sm">
              {userName?.split(' ')[0]}
            </Text>
            <Image
              source={avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'}
              contentFit="cover"
              transition={1000}
              className="w-8 h-8 rounded-full bg-gray-200"
            />
          </TouchableOpacity>
        ) : (
          <Link href="/(tabs)/Auth/login" asChild onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
            <TouchableOpacity 
              activeOpacity={0.8}
              className="bg-gray-900 dark:bg-white px-5 py-2.5 rounded-2xl flex-row justify-center items-center"
            >
              <Text className="text-white dark:text-gray-900 font-bold text-sm mr-2">
                Log In
              </Text>
              <Ionicons 
                name="arrow-forward" 
                size={16} 
                color="white" 
                className="dark:text-gray-900"
              />
            </TouchableOpacity>
          </Link>
        )}
      </View>
    </Animated.View>
  );
};

export default Header;
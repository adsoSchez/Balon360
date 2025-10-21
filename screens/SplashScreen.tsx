import React, { useEffect } from "react";
import { View, Text, Image, StatusBar, Animated, Platform } from "react-native";
import type { SplashScreenProps } from "../navigation/MainNavigator";

export default function SplashScreen({ navigation }: SplashScreenProps) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.3);

  useEffect(() => {
    // Animación de entrada
    // useNativeDriver solo en iOS/Android, no en web
    const useNative = Platform.OS !== 'web';
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: useNative,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 3,
        useNativeDriver: useNative,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 2500);
    
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 bg-dark justify-center items-center relative">
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />
      
      {/* Círculos decorativos de fondo */}
      <View className="absolute top-20 right-10 w-40 h-40 bg-primary/5 rounded-full" />
      <View className="absolute bottom-32 left-8 w-56 h-56 bg-primary/10 rounded-full" />
      
      {/* Contenido principal */}
      <Animated.View 
        style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
        className="items-center"
      >
        {/* Logo */}
        <View className="bg-secondary p-6 rounded-3xl mb-8 border-4 border-primary/20 shadow-2xl">
          <Image
            source={require("../assets/icon.png")}
            className="w-32 h-32"
          />
        </View>

        {/* Título con efecto */}
        <View className="items-center mb-2">
          <Text className="text-primary text-5xl font-black tracking-wider">
            Balon360
          </Text>
          <View className="w-24 h-1 bg-primary rounded-full mt-2" />
        </View>

        {/* Subtítulo */}
        <Text className="text-white/80 text-base mt-4 text-center px-8">
          ⚽ Fútbol en vivo, como nunca antes ⚽
        </Text>
        
        {/* Badge premium */}
        <View className="mt-6 bg-primary/10 px-4 py-2 rounded-full border border-primary/30">
          <Text className="text-primary text-xs font-bold">PREMIUM SPORTS APP</Text>
        </View>
      </Animated.View>

      {/* Footer */}
      <View className="absolute bottom-10 items-center">
        <Text className="text-gray-500 text-xs">Cargando partidos en vivo...</Text>
        <View className="flex-row mt-3">
          <View className="w-2 h-2 bg-primary rounded-full mx-1 animate-pulse" />
          <View className="w-2 h-2 bg-primary/60 rounded-full mx-1 animate-pulse" />
          <View className="w-2 h-2 bg-primary/30 rounded-full mx-1 animate-pulse" />
        </View>
      </View>
    </View>
  );
}
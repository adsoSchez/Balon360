import { View, Text, FlatList, StatusBar, ScrollView } from "react-native";
import MatchCard from "../components/MatchCard";

export default function HomeScreen() {
  const matches = [
    {
      id: "1",
      homeTeam: "Barcelona",
      awayTeam: "Real Madrid",
      score: "2 - 1",
      status: "LIVE",
      minute: "67",
    },
    {
      id: "2",
      homeTeam: "Liverpool",
      awayTeam: "Manchester City",
      score: "1 - 3",
      status: "FT",
    },
    {
      id: "3",
      homeTeam: "PSG",
      awayTeam: "AC Milan",
      score: "-",
      status: "UPCOMING",
    },
  ];

  return (
    <View className="flex-1 bg-dark">
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />
      
      {/* Header con gradiente visual */}
      <View className="pt-12 pb-6 px-4 bg-secondary border-b-2 border-primary/20">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-primary text-4xl font-bold">Balon360 ⚽</Text>
          <View className="bg-primary/10 px-3 py-1 rounded-full">
            <Text className="text-primary text-xs font-bold">EN VIVO</Text>
          </View>
        </View>
        <Text className="text-gray-400 text-sm">Fútbol en vivo, donde quieras</Text>
      </View>

      {/* Sección de partidos */}
      <View className="flex-1 pt-4">
        <View className="px-4 mb-3">
          <Text className="text-white text-xl font-bold mb-1">Partidos de Hoy</Text>
          <Text className="text-gray-400 text-xs">
            {matches.length} partidos disponibles
          </Text>
        </View>

        <FlatList
          data={matches}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MatchCard {...item} />}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-6"
        />
      </View>
    </View>
  );
}
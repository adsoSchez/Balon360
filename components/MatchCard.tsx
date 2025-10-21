import { View, Text, TouchableOpacity } from "react-native";

interface MatchProps {
  homeTeam: string;
  awayTeam: string;
  score: string;
  status: string;
  minute?: string;
}

export default function MatchCard({ homeTeam, awayTeam, score, status, minute }: MatchProps) {
  const live = status === "LIVE";
  const finished = status === "FT";
  const upcoming = status === "UPCOMING";

  return (
    <TouchableOpacity 
      activeOpacity={0.8}
      className="bg-secondary rounded-2xl p-5 mb-4 mx-4 border-2 border-primary/10 shadow-lg"
    >
      {/* Badge de estado */}
      <View className="absolute top-3 right-3">
        {live && (
          <View className="bg-red-500/20 px-3 py-1 rounded-full flex-row items-center">
            <View className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
            <Text className="text-red-500 text-xs font-bold">{minute}'</Text>
          </View>
        )}
        {finished && (
          <View className="bg-gray-500/20 px-3 py-1 rounded-full">
            <Text className="text-gray-400 text-xs font-bold">FINAL</Text>
          </View>
        )}
        {upcoming && (
          <View className="bg-green-500/20 px-3 py-1 rounded-full">
            <Text className="text-green-400 text-xs font-bold">PRÓXIMO</Text>
          </View>
        )}
      </View>

      {/* Equipos y marcador */}
      <View className="flex-row justify-between items-center mt-2">
        {/* Equipo Local */}
        <View className="flex-1">
          <Text className="text-white text-lg font-bold mb-1">{homeTeam}</Text>
          <View className="w-12 h-1 bg-primary rounded-full" />
        </View>

        {/* Marcador */}
        <View className="mx-6 items-center bg-dark/50 px-6 py-3 rounded-xl border border-primary/20">
          <Text className="text-primary text-3xl font-black tracking-wider">
            {score}
          </Text>
        </View>

        {/* Equipo Visitante */}
        <View className="flex-1 items-end">
          <Text className="text-white text-lg font-bold mb-1">{awayTeam}</Text>
          <View className="w-12 h-1 bg-gray-500 rounded-full" />
        </View>
      </View>

      {/* Footer con información adicional */}
      <View className="flex-row justify-between items-center mt-4 pt-3 border-t border-primary/10">
        <Text className="text-gray-400 text-xs">
          {live ? "� En vivo ahora" : finished ? "⏱️ Partido finalizado" : "📅 Por comenzar"}
        </Text>
        <Text className="text-primary text-xs font-semibold">Ver detalles →</Text>
      </View>
    </TouchableOpacity>
  );
}
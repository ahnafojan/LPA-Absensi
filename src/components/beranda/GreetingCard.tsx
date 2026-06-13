import { Clock } from "lucide-react-native";
import { Text, View } from "react-native";

interface GreetingCardProps {
  username: string;
}

function capitalizeFirstLetter(value: string): string {
  if (!value) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getGreeting(hour: number): string {
  if (hour >= 4 && hour < 11) {
    return "Selamat pagi";
  }

  if (hour >= 11 && hour < 15) {
    return "Selamat siang";
  }

  if (hour >= 15 && hour < 18) {
    return "Selamat sore";
  }

  return "Selamat malam";
}

export function GreetingCard({ username }: GreetingCardProps) {
  const now = new Date();
  const dateLabel = capitalizeFirstLetter(
    now.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      weekday: "long",
      year: "numeric",
    }),
  );
  const greeting = getGreeting(now.getHours());

  return (
    <View className="rounded-2xl bg-[#1A3C6E] p-6">
      <Text className="text-[15px] font-semibold text-white opacity-80">
        {dateLabel}
      </Text>

      <Text className="mt-3 text-[24px] font-bold leading-8 text-white">
        {greeting}, {username} 👋
      </Text>

      <View className="mt-6 self-start flex-row items-center rounded-full border border-white/10 bg-white/15 px-4 py-2">
        <Clock color="#FFFFFF" size={18} strokeWidth={2.4} />
        <Text className="ml-2 text-[14px] font-bold text-white">
          Shift Pagi • 08:00 - 16:00
        </Text>
      </View>
    </View>
  );
}

import { ScrollView, Text } from "react-native";
import { globalStyles } from "@/styles/global";
import { Link } from "expo-router";

export default function MealsScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
      <Link href="/add-meals">Add Meals</Link>
    </ScrollView>
  );
}

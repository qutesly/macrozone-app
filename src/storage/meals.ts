import AsyncStorage from "@react-native-async-storage/async-storage";

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
};

const MEALS_KEY = "meals";

export const getMeals = async (): Promise<Meal[]> => {
  try {
    const data = await AsyncStorage.getItem(MEALS_KEY);

    return data ? (JSON.parse(data) as Meal[]) : [];
  } catch (error) {
    console.error("Error retrieving meals from AsyncStorage:", error);
    return [];
  }
};

export const addMeal = async (
  meal: Omit<Meal, "id" | "createdAt">,
): Promise<Meal> => {
  const meals = await getMeals();
  const newMeal: Meal = {
    ...meal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]));
  return newMeal;
};

export const deleteMeal = async (id: string): Promise<void> => {
  try {
    const meals = await getMeals();
    const filteredMeals = meals.filter((meal) => meal.id !== id);

    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filteredMeals));
  } catch (error) {
    console.error("Error deleting meal from AsyncStorage:", error);
  }
};

export const clearAllMeals = async (): Promise<void> => {
  await AsyncStorage.removeItem(MEALS_KEY);
};

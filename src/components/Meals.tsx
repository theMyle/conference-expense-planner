import React, { useState, useEffect } from "react";

interface MealItem {
  name: string;
  price: number;
  quantity?: number;
}

interface MealsProps {
  data?: MealItem[];
  onChange?: (updatedMeals: MealItem[], totalCost: number) => void;
}

const Meals: React.FC<MealsProps> = ({ data = [], onChange }) => {
  // Default meals if App passes an empty array
  const defaultMeals: MealItem[] = [
    { name: "Breakfast", price: 50 },
    { name: "Lunch", price: 60 },
    { name: "High Tea", price: 25 },
    { name: "Dinner", price: 70 },
  ];

  const [meals, setMeals] = useState<MealItem[]>(
    data.length > 0 ? data : defaultMeals
  );
  const [totalCost, setTotalCost] = useState<number>(0);

  // Calculate total whenever selections change
  useEffect(() => {
    const total = meals.reduce(
      (sum, meal) => sum + (meal.quantity || 0) * meal.price,
      0
    );
    setTotalCost(total);
    if (onChange) onChange(meals, total);
  }, [meals, onChange]);

  // Handle dropdown changes
  const handleSelectChange = (mealName: string, value: string) => {
    const updated = meals.map((meal) =>
      meal.name === mealName
        ? { ...meal, quantity: parseInt(value) || 0 }
        : meal
    );
    setMeals(updated);
  };

  return (
    <section className="bg-gray-50 p-8 rounded-xl shadow-md max-w-lg mx-auto my-10">
      <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">
        Meals Selection
      </h2>

      <div className="space-y-5">
        {meals.map((meal) => (
          <div
            key={meal.name}
            className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200"
          >
            <div>
              <p className="font-medium text-gray-800">{meal.name}</p>
              <p className="text-sm text-gray-500">
                ${meal.price} per person
              </p>
            </div>

            <select
              value={meal.quantity ?? ""}
              onChange={(e) => handleSelectChange(meal.name, e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select</option>
              {[...Array(21).keys()].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center bg-white p-4 rounded-lg border border-gray-200">
        <p className="text-lg font-semibold text-gray-800">
          Total Cost:{" "}
          <span className="text-blue-600">${totalCost.toLocaleString()}</span>
        </p>
      </div>
    </section>
  );
};

export default Meals;

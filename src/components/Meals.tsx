import React, { useState, useEffect, useMemo } from "react";

interface MealItem {
  name: string;
  price: number;
  selected?: boolean;
  quantity?: number;
}

interface MealsProps {
  data?: MealItem[];
  maxPeople?: number;
  onChange?: (updatedMeals: MealItem[], totalCost: number) => void;
}

const formatCurrency = (n: number) =>
  n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Meals: React.FC<MealsProps> = ({ data, maxPeople = 20, onChange }) => {
  const defaultMeals: MealItem[] = [
    { name: "Breakfast", price: 50 },
    { name: "Lunch", price: 60 },
    { name: "High Tea", price: 25 },
    { name: "Dinner", price: 70 },
  ];

  const initialMeals = useMemo(
    () =>
      (data && data.length > 0 ? data : defaultMeals).map((m) => ({
        ...m,
        selected: !!m.selected,
        quantity: m.quantity ?? 0,
      })),
    [data]
  );

  const [meals, setMeals] = useState<MealItem[]>(initialMeals);
  const [numPeople, setNumPeople] = useState<number>(0);

  const totalCost = useMemo(
    () =>
      meals.reduce(
        (sum, meal) => sum + (meal.selected ? numPeople * meal.price : 0),
        0
      ),
    [meals, numPeople]
  );

  useEffect(() => {
    const updatedMeals = meals.map((meal) => ({
      ...meal,
      quantity: meal.selected ? numPeople : 0,
    }));
    onChange?.(updatedMeals, totalCost);
  }, [meals, numPeople, totalCost, onChange]);

  const toggleMeal = (mealName: string) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.name === mealName ? { ...m, selected: !m.selected } : m
      )
    );
  };

  const handleNumPeopleChange = (value: string) => {
    const parsed = parseInt(value, 10);
    const newValue = Number.isNaN(parsed) ? 0 : Math.min(Math.max(parsed, 0), maxPeople);
    setNumPeople(newValue);
  };

  return (
    <section className="max-w-lg mx-auto my-10">
      <h2 className="text-2xl font-semibold text-center text-sky-700 mb-6">
        Meals Selection
      </h2>

      {/* Number of people dropdown */}
      <div className="flex items-center justify-center mb-6">
        <label htmlFor="numPeople" className="mr-3 font-medium text-sky-700">
          Number of people:
        </label>
        <select
          id="numPeople"
          value={numPeople}
          onChange={(e) => handleNumPeopleChange(e.target.value)}
          className="border border-sky-400 rounded px-3 py-2 text-black font-medium bg-white focus:outline-none focus:ring-2 focus:ring-sky-400"
          aria-label="Select number of people"
        >
          {[...Array(maxPeople + 1).keys()].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      {/* Meal list with checkboxes and per-meal subtotal */}
      <div className="space-y-4">
        {meals.map((meal) => {
          const subtotal = meal.selected ? numPeople * meal.price : 0;
          return (
            <div
              key={meal.name}
              className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-sky-200"
            >
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={meal.selected}
                  onChange={() => toggleMeal(meal.name)}
                  className="w-5 h-5 text-sky-600 accent-sky-600"
                  aria-label={`Select ${meal.name}`}
                />
                <div>
                  <div className="font-medium text-sky-800">{meal.name}</div>
                  <div className="text-sm text-sky-600">
                    ${formatCurrency(meal.price)} per person
                  </div>
                </div>
              </label>

              <div className="text-right">
                <div className="text-xs text-sky-500">Subtotal</div>
                <div className="font-semibold text-sky-700">
                  ${formatCurrency(subtotal)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total */}
      <div className="mt-6 bg-white p-4 rounded-lg border border-sky-200 text-center">
        <div className="text-sm text-sky-600">Total Cost</div>
        <div className="text-xl font-bold text-sky-700">
          ${formatCurrency(totalCost)}
        </div>
      </div>
    </section>
  );
};

export default Meals;
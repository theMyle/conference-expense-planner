import React, { useState, useEffect } from "react";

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

const Meals: React.FC<MealsProps> = ({ data = [], maxPeople = 20, onChange }) => {
  const defaultMeals: MealItem[] = [
    { name: "Breakfast", price: 50 },
    { name: "Lunch", price: 60 },
    { name: "High Tea", price: 25 },
    { name: "Dinner", price: 70 },
  ];

  const initialMeals = (data.length > 0 ? data : defaultMeals).map((m) => ({
    ...m,
    selected: !!m.selected,
    quantity: m.quantity ?? 0,
  }));

  const [meals, setMeals] = useState<MealItem[]>(initialMeals);
  const [numPeople, setNumPeople] = useState<number>(0);
  const [totalCost, setTotalCost] = useState<number>(0);

  useEffect(() => {
    const total = meals.reduce(
      (sum, meal) => sum + (meal.selected ? numPeople * meal.price : 0),
      0
    );
    setTotalCost(total);

    const updatedMeals = meals.map((meal) => ({
      ...meal,
      quantity: meal.selected ? numPeople : 0,
    }));

    if (onChange) onChange(updatedMeals, total);
  }, [meals, numPeople, onChange]);

  const toggleMeal = (mealName: string) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.name === mealName ? { ...m, selected: !m.selected } : m
      )
    );
  };

  const handleNumPeopleChange = (value: string) => {
    const parsed = parseInt(value, 10);
    setNumPeople(Number.isNaN(parsed) ? 0 : parsed);
  };

  return (
    <div className="min-h-screen flex flex-col bg-sky-50">
      {/* 💠 Header */}
      <header className="bg-sky-700 text-white px-8 py-6 shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">Meal Selection</h1>
        <p className="text-sky-100 text-base mt-1">
          Choose your meals and enter the number of people to calculate your total.
        </p>
      </header>

      {/* 💧 Main Content */}
      <main className="flex-grow px-8 py-10">
        {/* Search bar for number of people */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <label className="font-semibold text-sky-800 text-lg">
            Number of people:
          </label>

          <div className="relative w-64">
            <input
              type="number"
              value={numPeople || ""}
              onChange={(e) => handleNumPeopleChange(e.target.value)}
              placeholder="Enter number of people..."
              className="w-full border border-sky-400 rounded-lg px-4 py-2 text-black bg-white shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-sky-400 pl-10"
            />
            {/* Search icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-3 top-2.5 h-5 w-5 text-sky-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
              />
            </svg>
          </div>
        </div>

        {/* Meal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {meals.map((meal) => {
            const subtotal = meal.selected ? numPeople * meal.price : 0;
            return (
              <div
                key={meal.name}
                className={`flex flex-col justify-between bg-white border-2 ${
                  meal.selected ? "border-sky-500" : "border-sky-100"
                } p-6 rounded-xl shadow-md transition-all duration-200 hover:shadow-lg`}
              >
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={!!meal.selected}
                    onChange={() => toggleMeal(meal.name)}
                    className="w-5 h-5 mr-3 accent-sky-600"
                  />
                  <div>
                    <div className="text-xl font-semibold text-sky-800">
                      {meal.name}
                    </div>
                    <div className="text-sm text-sky-600">
                      ${meal.price} per person
                    </div>
                  </div>
                </div>

                <div className="text-right mt-auto">
                  <div className="text-xs text-sky-500">Subtotal</div>
                  <div className="font-semibold text-sky-700 text-lg">
                    ${formatCurrency(subtotal)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Total */}
        <div className="mt-10 text-center bg-white border border-sky-200 p-6 rounded-lg shadow-md">
          <div className="text-lg text-sky-600 font-medium">Total Cost</div>
          <div className="text-3xl font-bold text-sky-800 mt-2">
            ${formatCurrency(totalCost)}
          </div>
        </div>
      </main>

      {/* 💬 Footer */}
      <footer className="bg-sky-700 text-white text-center py-4 mt-auto">
        <p className="text-sm">© 2025 Meal Selection App — All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Meals;

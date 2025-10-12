import React from "react";

interface MealItem {
  name: string;
  price: number;
  quantity?: number;
}

interface MealsSectionProps {
  data: MealItem[];
  onChange: (item: MealItem, value: string) => void;
}

const Meals: React.FC<MealsSectionProps> = ({ data, onChange }) => {
  return (
    <section>
      <h3>Meals Selection</h3>
      {data.map((meal, index) => (
        <div key={index} className="item-row">
          <span>
            {meal.name} (${meal.price} per person)
          </span>
          <input
            type="number"
            min="0"
            placeholder="Enter # of people"
            value={meal.quantity ?? ""}
            onChange={(e) => onChange(meal, e.target.value)}
            style={{ width: "120px", textAlign: "center" }}
          />
        </div>
      ))}
    </section>
  );
};

export default Meals;

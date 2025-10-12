export interface MealItem {
  name: string;
  price: number;
  selected: boolean;
}

interface MealsProps {
  data: MealItem[];
  numberOfPeople: number;
  onChangeMealSelected: (index: number) => void;
  onChangeNumberOfPeople: (value: number) => void;
}

export default function Meals(
  { data,
    numberOfPeople,
    onChangeMealSelected,
    onChangeNumberOfPeople
  }: MealsProps) {

  return (
    <section className="bg-gray-200 min-h-screen pt-4">
      <div className="flex p-2 bg-blue-900 justify-center text-white">
        <h3 className="text-2xl font-bold">Meals Selection</h3>
      </div>

      <div className="flex flex-col items-center">
        {/* meals */}
        {
          data.map((meal, idx) => (
            <MealListing meal={meal} key={idx} />
          ))}

        {/* Cost summary */}
        <div>
          <p className="text-2xl text-black bg-white px-4 py-2 inline-block rounded">Total Cost: {500} harcoded</p>
        </div>
      </div>

    </section >

  );
}

function MealListing({ meal }: { meal: MealItem }) {
  return (
    <div className="bg-red-200">
      <p>{meal.name}</p>
      <p>${meal.price}</p>
    </div>
  )
}
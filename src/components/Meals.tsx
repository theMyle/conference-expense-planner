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

      <div className="flex flex-col items-center justify-center pt-10 gap-10">
        {/* number of people */}
        <div className="flex gap-2 items-center">
          <label htmlFor="nop" className="font-bold">Number of People</label>
          <input
            type="number"
            id="nop"
            className="bg-white rounded focus:outline-none px-4 py-2"
            value={numberOfPeople}
            onChange={(e) => {
              onChangeNumberOfPeople(Number(e.target.value));
            }}
          />
        </div>

        {/* meals */}
        <div className="flex gap-2 p-4">
          {data.map((meal, idx) => (
            <MealListing
              meal={meal}
              index={idx}
              key={idx}
              onChangeMealSelected={onChangeMealSelected}
            />
          ))}
        </div>

        {/* Cost summary */}
        <div className="flex-0">
          <p className="text-2xl text-black bg-white px-4 py-2 inline-block rounded">Total Cost: {data
            .filter((meal) => meal.selected)
            .reduce((sum, meal) => sum + (numberOfPeople * meal.price), 0)
          }</p>
        </div>
      </div>
    </section >

  );
}

type MealListingProps = {
  meal: MealItem;
  index: number;
  onChangeMealSelected: (idx: number) => void;
}

function MealListing({ meal, index, onChangeMealSelected }: MealListingProps) {
  function handleClick() {
    onChangeMealSelected(index)
  }

  return (
    <div
      className="bg-white p-2 px-4 rounded min-w-30 flex items-center gap-4"
      onClick={() => handleClick()}
    >
      <input
        id={`check${index}`}
        type="checkbox"
        checked={meal.selected}
        onChange={(e) => e.stopPropagation()}
      />
      <div>
        <p>{meal.name}</p>
        <p>${meal.price}</p>
      </div>
    </div>
  )
}
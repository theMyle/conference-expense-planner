import Heading from "./Heading";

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
    <section className="pt-4">

      <Heading>Meals Selection</Heading>

      <div className="flex flex-col items-center justify-center pt-15 gap-10">
        {/* number of people */}
        <div className="flex gap-5 items-center">
          <label htmlFor="nop" className="font-bold text-[#f3deb2]">Number of People</label>
          <input
            type="number"
            id="nop"
            className=" rounded focus:outline-none px-4 py-2 text-[#f3deb2] w-32 border-2 border-[#61534e] bg-[#232229] font-semibold"
            value={numberOfPeople}
            onChange={(e) => {
              onChangeNumberOfPeople(Number(e.target.value));
            }}
            min={0}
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
          <p className="p-4 px-8 rounded-4xl text-lg m-8 bg-[#232229] text-[#f3deb2] font-bold border-2 border-[#61534e]">Total Cost: ${data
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
      className="border-2 border-[#61534e] bg-[#232229] text-[#f3deb2] p-2 px-4 rounded min-w-30 flex items-center gap-4 text-lg"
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
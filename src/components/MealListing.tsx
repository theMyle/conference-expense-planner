
type MealListingProps = {
  meal: MealItem;
  index: number;
  onChangeMealSelected: (idx: number) => void;
}

export default function MealListing({ meal, index, onChangeMealSelected }: MealListingProps) {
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

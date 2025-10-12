import { useState } from 'react'
import Home from './components/Home.tsx'
import Meals from './components/Meals.tsx'
import type { MealItem } from './components/Meals.tsx';

const sampleMeals: MealItem[] = [
  { name: "Breakfast", price: 50, selected: false },
  { name: "Lunch", price: 65, selected: false },
  { name: "Dinner", price: 70, selected: false },
]

function App() {
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [numberOfPeople, setNumberOfPeople] = useState(0);

  const handleMealChange = (index: number) => {
    const newMeals = [...meals];
    newMeals[index].selected = !meals[index].selected;
    setMeals(newMeals);
  }

  return (
    <>
      <Home />

      <Meals
        data={sampleMeals}
        numberOfPeople={numberOfPeople}
        onChangeMealSelected={handleMealChange}
        onChangeNumberOfPeople={setNumberOfPeople} />
    </>
  )
}

export default App

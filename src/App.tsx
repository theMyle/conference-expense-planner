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
  const [meals, setMeals] = useState<MealItem[]>(sampleMeals);
  const [numberOfPeople, setNumberOfPeople] = useState(0);
  const [isHome, setIsHome] = useState(true);

  const handleMealChange = (index: number) => {
    setMeals(prevmeals => {
      const newmeals = [...prevmeals];
      newmeals[index].selected = !newmeals[index].selected;
      console.log(newmeals[index].selected)
      return newmeals;
    })
  }

  const handleIsHomeChange = () => {
    setIsHome(false);
  }

  return (
    <>
      {isHome && <Home onClick={handleIsHomeChange} />}

      {!isHome &&
        <div>
          <Meals
            data={meals}
            numberOfPeople={numberOfPeople}
            onChangeMealSelected={handleMealChange}
            onChangeNumberOfPeople={setNumberOfPeople} />
        </div>
      }
    </>
  )
}

export default App

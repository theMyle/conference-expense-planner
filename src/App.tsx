import { useState } from 'react'
import Home from './components/Home.tsx'
import Meals from './components/Meals.tsx'
import type { MealItem } from './components/Meals.tsx';
import NavBar from './components/NavBar.tsx';
import Venue from './components/Venue.tsx';

const sampleMeals: MealItem[] = [
  { name: "Breakfast", price: 50, selected: false },
  { name: "Lunch", price: 65, selected: false },
  { name: "Dinner", price: 70, selected: false },
]

function App() {
  const [meals, setMeals] = useState<MealItem[]>(sampleMeals);
  const [numberOfPeople, setNumberOfPeople] = useState(0);
  const [isHome, setIsHome] = useState(true);
  const [route, setRoute] = useState<'venue' | 'addons' | 'meals'>('venue');

  const handleMealChange = (index: number) => {
    setMeals(prevmeals => {
      const newmeals = [...prevmeals];
      newmeals[index].selected = !newmeals[index].selected;
      console.log(newmeals[index].selected)
      return newmeals;
    })
  }

  const handleIsHomeChange = () => {
    setIsHome(e => !e);
  }

  return (
    <div className="relative min-h-screen bg-[#242424]">

      {/* background image layer at 30% opacity; does not affect content */}
      <div className="absolute inset-0 bg-[url('https://wallpaperbat.com/img/902969-southwest-missouris-event-planning-guide.jpg')] bg-cover bg-center opacity-20 pointer-events-none"></div>

      {/* content layer above background */}
      <div className="relative z-10">
        {isHome && <Home onClick={handleIsHomeChange} />}

        {!isHome && (
          <div className="min-h-screen">
            <NavBar
              onClick={handleIsHomeChange}
              toAddons={() => {
                setRoute('addons')
              }}
              toVenue={() => {
                setRoute('venue')
              }}
              toMeals={() => {
                setRoute('meals')
              }}
              toSummary={() => { }}
            />

            {route === 'meals' && (
              <Meals
                data={meals}
                numberOfPeople={numberOfPeople}
                onChangeMealSelected={handleMealChange}
                onChangeNumberOfPeople={setNumberOfPeople}
              />
            )}

            {route === 'venue' && (
              <Venue
              />
            )}

          </div>
        )}
      </div>
    </div>
  )
}

export default App

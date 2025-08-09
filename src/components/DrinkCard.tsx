import type { Drink } from "../types"
import { useAppStore } from "../stores/useAppStore"

type DrinkCardProps = {
    drink: Drink
}

export default function DrinkCard({drink} : DrinkCardProps) {

  const {selectRecipe} = useAppStore()

  return (
    <div className="bordar shadow-lg">
        <div className="overflow-hidden">
            <img className="hover:scale-125 transition-transform hover:rotate-2" src={drink.strDrinkThumb} alt={`Imagen de ${drink.strDrink}`} />
        </div>
        <div className="p-5">
            <h2 className="text-2xl truncate font-black">{drink.strDrink}</h2>
            <button onClick={() => selectRecipe(drink.idDrink)} type="button" className="bg-orange-400 hover:bg-orange-600 mt-5 w-full p-3 font-bold text-white cursor-pointer">Ver Receta</button>
        </div>
    </div>
  )
}

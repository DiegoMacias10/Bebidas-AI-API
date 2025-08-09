import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { useAppStore } from "../stores/useAppStore"

export default function Header() {

    const [searchFilters, setSearchFilters] = useState({
        ingredient: '',
        category: ''
    })

    const {pathname} = useLocation()
    const isHome = useMemo(() => pathname === '/' , [pathname])

    const {fetchCategories, categories, searchRecipes, showNotification} = useAppStore()

    useEffect(() => {
        fetchCategories()
    } , [])

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearchFilters({
            ...searchFilters,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        //Validacion
        if(Object.values(searchFilters).includes('')) {
            showNotification({
                text: "Todos los campos son obligatorios",
                error: true
            })
            return
        }

        //Consultar recetas
        searchRecipes(searchFilters)
    }

  return (
    <header className={isHome ? "bg-[url('/bg.jpg')] bg-center bg-cover" : 'bg-slate-700'}>
        <div className="mx-auto container px-5 py-16">
            <div className="flex justify-between items-center">
                <div className="">
                    <img className="w-32" src="/logo.svg" alt="logotipo" />
                </div>
                <nav className="flex gap-4">
                    <NavLink 
                        to="/" 
                        className={({isActive}) => 
                            isActive ? "uppercase font-bold text-orange-500 hover:text-white" : "uppercase font-bold text-white hover:text-orange-500"
                    }>Inicio</NavLink>
                    <NavLink 
                        to="/favoritos" 
                        className={({isActive}) => 
                            isActive ? "uppercase font-bold text-orange-500 hover:text-white" : "uppercase font-bold text-white hover:text-orange-500"
                    }>Favoritos</NavLink>
                    <NavLink 
                        to="/ai" 
                        className={({isActive}) => 
                            isActive ? "uppercase font-bold text-orange-500 hover:text-white" : "uppercase font-bold text-white hover:text-orange-500"
                    }>Generar con AI</NavLink>
                    
                </nav>
            </div>
            {isHome && (
                <form onSubmit={handleSubmit} className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6">
                    <div className="space-y-4">
                        <label htmlFor="ingredient" className="block text-white uppercase font-extrabold text-lg">Nombre o Ingredientes</label>
                        <input onChange={handleChange} value={searchFilters.ingredient} className="p-3 w-full rounded-lg focus:outline-none bg-white" type="text" id="ingredient" name="ingredient" placeholder="Nombre o Ingrediente. Ej. Vodka, Tequila, Café."/>
                    </div>
                    <div className="space-y-4">
                        <label htmlFor="category" className="block text-white uppercase font-extrabold text-lg">Categoría</label>
                        <select onChange={handleChange} value={searchFilters.category} className="p-3 w-full rounded-lg focus:outline-none bg-white" id="category" name="category">
                            <option value="">--Seleccione--</option>
                            {categories.drinks.map(category => (
                                <option key={category.strCategory} value={category.strCategory}>{category.strCategory}</option>
                            ))}
                        </select>
                    </div>
                    <input className="cursor-pointer bg-orange-700 hover:bg-orange-800 text-white rounded-lg font-extrabold w-full p-2 uppercase" type="submit" value="Buscar Recetas"/>
                </form>
            )}
        </div>
    </header>
  )
}

import { useState } from 'react'
import { plantList } from '../data/plantList'
import PlantItem from './PlantItem'
import Categories from './Categories'
import SearchBar from './SearchBar'
import '../styles/ShoppingList.css'

/**
 * ShoppingList - Page principale avec la liste des plantes
 * 
 * Props:
 * - cart: array - Le panier actuel
 * - updateCart: function - Mettre à jour le panier
 * - onAddToCart: function - Callback pour afficher une notification
 */
const ShoppingList = ({ cart, updateCart, onAddToCart }) => {
	const [activeCategory, setActiveCategory] = useState('')
	const [searchTerm, setSearchTerm] = useState('')  // ← État pour la recherche
	
	const categories = plantList.reduce(
		(acc, plant) =>
			acc.includes(plant.category) ? acc : acc.concat(plant.category),
		[]
	)
	
	const addToCart = (name, price) => {
		const currentPlantSaved = cart.find((plant) => plant.name === name)
		if (currentPlantSaved) {
			const cartFilteredCurrentPlant = cart.filter(
				(plant) => plant.name !== name
			)
			updateCart([
				...cartFilteredCurrentPlant,
				{ name, price, amount: currentPlantSaved.amount + 1 }
			])
		} else {
			updateCart([...cart, { name, price, amount: 1 }])
		}
		
		onAddToCart(`${name} ajouté au panier`)
	}

	return (
		<div className='lmj-shopping-list'>
			{/* Barre de recherche */}
			<SearchBar 
				searchValue={searchTerm}
				onSearchChange={setSearchTerm}
			/>
			
			<Categories
				categories={categories}
				setActiveCategory={setActiveCategory}
				activeCategory={activeCategory}
			/>

			<ul className='lmj-plant-list'>
				{plantList.map(({ id, cover, name, water, light, price, category }) => {
					// Filtrer par catégorie OU par recherche
					const matchesCategory = !activeCategory || activeCategory === category
					const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase())
					
					if (matchesCategory && matchesSearch) {
						return (
							<div key={id} className='lmj-plant-card'>
								<PlantItem
									cover={cover}
									name={name}
									water={water}
									light={light}
									price={price}
								/>
								<button className='lmj-add-button' onClick={() => addToCart(name, price)}>
									Ajouter au panier
							</button>
						</div>
					)
				}
				return null
			})}
		</ul>
		</div>
	)
}

export default ShoppingList
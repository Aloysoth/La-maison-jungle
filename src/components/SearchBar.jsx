import '../styles/SearchBar.css'

/**
 * Composant SearchBar - Barre de recherche pour filtrer les plantes
 * 
 * Props:
 * - searchValue: string - La valeur actuelle de la recherche
 * - onSearchChange: function - Callback quand la recherche change
 */
const SearchBar = ({ searchValue, onSearchChange }) => {
	return (
		<div className='search-bar'>
			<input
				type='text'
				placeholder='🔍 Chercher une plante...'
				value={searchValue}
				onChange={(e) => onSearchChange(e.target.value)}
				className='search-input'
			/>
			{searchValue && (
				<button 
					className='search-clear'
					onClick={() => onSearchChange('')}
					aria-label="Effacer la recherche"
				>
					✕
				</button>
			)}
		</div>
	)
}

export default SearchBar

import { useEffect } from 'react'
import '../styles/Toast.css'

/**
 * Composant Toast
 * Affiche une notification qui disparaît après quelques secondes
 * 
 * Props:
 * - message: string - Le texte à afficher
 * - onClose: function - Appelée quand le toast doit disparaître
 */
const Toast = ({ message, onClose }) => {
	// useEffect = "Effet secondaire" : déclencher une action après le rendu
	// Ici : faire disparaître le toast après 3 secondes
	useEffect(() => {
		// setTimeout = Attendre 3000ms (3 secondes), puis exécuter onClose()
		const timer = setTimeout(onClose, 3000)
		
		// Cleanup : si le composant est détruit avant 3s, annuler le timer
		return () => clearTimeout(timer)
	}, [onClose])

	return (
		<div className='toast'>
			✓ {message}
		</div>
	)
}

export default Toast

import { useState, useEffect } from 'react'

import Banner from './components/Banner'
import Cart from './components/Cart'
import Footer from './components/Footer'
import ShoppingList from './components/ShoppingList'
import Toast from './components/Toast'
import logo from './assets/logo.png'
import './styles/Layout.css'
import './styles/ToastsContainer.css'
import './index.css'

const App = () => {
    const savedCart = localStorage.getItem('cart')
    const [cart, updateCart] = useState(savedCart ? JSON.parse(savedCart) : [])
    const [toasts, setToasts] = useState([])  // ← État pour les notifications
    
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    /**
     * Fonction pour afficher une notification toast
     * @param {string} message - Le message à afficher
     */
    const showToast = (message) => {
        const id = Date.now()  // ID unique basé sur le timestamp
        setToasts(prev => [...prev, { id, message }])
    }

    /**
     * Fonction pour supprimer une notification toast
     * @param {number} id - L'ID du toast à supprimer
     */
    const removeToast = (id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }

    return (
        <div>
            <Banner cartCount={cart.length}>
                <img src={logo} alt='logo-la-maison-jungle' className='lmj-logo' />
                <h1 className='lmj-title'>La maison jungle</h1>
            </Banner>
            <div className='lmj-layout-inner'>
                <Cart cart={cart} updateCart={updateCart} />
                {/* Passer la fonction showToast à ShoppingList */}
                <ShoppingList 
                    cart={cart} 
                    updateCart={updateCart} 
                    onAddToCart={showToast}
                />
            </div>
            <Footer />
            
            {/* Afficher tous les toasts */}
            <div className='toasts-container'>
                {toasts.map(({ id, message }) => (
                    <Toast 
                        key={id} 
                        message={message} 
                        onClose={() => removeToast(id)} 
                    />
                ))}
            </div>
        </div>
    )
}

export default App
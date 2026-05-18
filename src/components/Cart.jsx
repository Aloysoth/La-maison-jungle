import { useState, useEffect } from 'react'

import '../styles/Cart.css'

const Cart = ({cart, updateCart}) => {
    const [isOpen, setIsOpen] = useState(true)
    const items = Object.keys(cart)
    const total = items.reduce(
        (acc, item) => acc + cart[item].amount * cart[item].price,
        0
    )
    useEffect(() => {
        document.title = `LMJ: ${total}€ d'achats`
    }, [total])

    /**
     * Augmenter la quantité d'une plante
     */
    const increaseQuantity = (plantName) => {
        const updatedCart = cart.map(item =>
            item.name === plantName
                ? { ...item, amount: item.amount + 1 }
                : item
        )
        updateCart(updatedCart)
    }

    /**
     * Diminuer la quantité d'une plante (minimum 1)
     */
    const decreaseQuantity = (plantName) => {
        const updatedCart = cart
            .map(item =>
                item.name === plantName && item.amount > 1
                    ? { ...item, amount: item.amount - 1 }
                    : item
            )
        updateCart(updatedCart)
    }

    /**
     * Supprimer une plante du panier
     */
    const removeFromCart = (plantName) => {
        const updatedCart = cart.filter(item => item.name !== plantName)
        updateCart(updatedCart)
    }

    return isOpen ? (
        <div className='lmj-cart'>
            <button
                className='lmj-cart-toggle-button'
                onClick={() => setIsOpen(false)}
            >
                ✕ Fermer
            </button>
            {cart.length > 0 ? (
                <div className='lmj-cart-content'>
                    <h2 className='lmj-cart-title'>🛒 Panier</h2>
                    <ul className='lmj-cart-items'>
                        {cart.map(({ name, price, amount }, index) => (
                            <li key={`${name}-${index}`} className='lmj-cart-item'>
                                <div className='lmj-cart-item-info'>
                                    <h4 className='lmj-cart-item-name'>{name}</h4>
                                    <p className='lmj-cart-item-price'>{price}€ x {amount}</p>
                                </div>
                                
                                <div className='lmj-cart-item-controls'>
                                    <button
                                        className='lmj-cart-btn-qty'
                                        onClick={() => decreaseQuantity(name)}
                                        aria-label={`Diminuer ${name}`}
                                    >
                                        −
                                    </button>
                                    <span className='lmj-cart-qty-display'>{amount}</span>
                                    <button
                                        className='lmj-cart-btn-qty'
                                        onClick={() => increaseQuantity(name)}
                                        aria-label={`Augmenter ${name}`}
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    className='lmj-cart-btn-remove'
                                    onClick={() => removeFromCart(name)}
                                    aria-label={`Supprimer ${name}`}
                                >
                                    🗑️
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className='lmj-cart-total'>
                        <h3>Total : <span className='lmj-cart-total-amount'>{total}€</span></h3>
                    </div>
                    <button className='lmj-cart-btn-checkout'>Passer commande</button>
                    <button className='lmj-cart-btn-empty' onClick={() => updateCart([])}>Vider le panier</button>
                </div>
            ) : (
                <div className='lmj-cart-empty'>Votre panier est vide 🌱</div>
            )}
        </div>
    ) : (
        <div className='lmj-cart-closed'>
            <button
                className='lmj-cart-toggle-button'
                onClick={() => setIsOpen(true)}
            >
                🛒 Ouvrir ({cart.length})
            </button>
        </div>
    )
}

export default Cart;
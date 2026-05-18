import '../styles/Banner.css'

/**
 * Composant Banner - Header de l'application
 * 
 * Props:
 * - children: ReactNode - Le contenu du banner (logo, titre)
 * - cartCount: number - Nombre d'articles dans le panier
 */
const Banner = ({ children, cartCount = 0 }) => {
    return (
        <div className='lmj-banner'>
            {children}
            {cartCount > 0 && (
                <div className='lmj-banner-badge'>{cartCount}</div>
            )}
        </div>
    )
}

export default Banner
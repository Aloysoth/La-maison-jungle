import CareScale from './CareScale'
import '../styles/PlantItem.css'

const PlantItem = ({ cover, name, water, light, price }) => {
	return (
		<li className='lmj-plant-item'>
			<div className='lmj-plant-item-wrapper'>
				<img className='lmj-plant-item-cover' src={cover} alt={`${name} cover`} />
				<div className='lmj-plant-item-price'>{price}€</div>
			</div>
			<h3 className='lmj-plant-item-name'>{name}</h3>
			<div className='lmj-plant-item-care'>
				<CareScale careType='water' scaleValue={water} />
				<CareScale careType='light' scaleValue={light} />
			</div>
		</li>
	)
}

export default PlantItem
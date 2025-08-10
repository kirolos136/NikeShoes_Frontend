import React from 'react';
import "./ProductContainer.css";

const ProductContainer = ({imageUrl,rating,name,price}) => {
  return (
    <div className='mainProductCotainer'>
        <div className='imageProductCotainer'>
            <img className='productImage' src={imageUrl} alt="nike shoes" />
        </div>
        <h2 className='productRating productContent'><span className='productStar'>★</span> ({rating})</h2>
        <h2 className='productContent'>{name}</h2>
        <h2 className='productContent productPrice'>{price}</h2>
    </div>
  )
}

export default ProductContainer

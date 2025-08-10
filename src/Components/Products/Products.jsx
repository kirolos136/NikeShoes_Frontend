import React from 'react'
import ProductContainer from '../ProductContainer/ProductContainer'
import "./product.css";

const Products = () => {
  return (
    <section id='products' className='products'>
        <h1 className='productsTitle'>Our <span className='popularWord'>Popular</span> Products</h1>
        <p className='productsDescription'>Experience top-notch quality and style Wth our sought-after
            <br />
            selections Discover a world Of comfort, destgn. and value.
        </p>
        <div className='ProductsAvialable'>
            <ProductContainer imageUrl="./nike_1.png" rating="4.5" name="Nike Air Jordan-01" price="$200" />
            <ProductContainer imageUrl="./nike_2.png" rating="4.7" name="Nike Air Jordan-02" price="$300" />
            <ProductContainer imageUrl="./nike_3.png" rating="4.8" name="Nike Air Jordan-02" price="$250" />
        </div>
    </section>
  )
}

export default Products

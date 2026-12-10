import React from 'react'
import "../Styles/ProductSection.css";
import Products from "../data/Products.jsx";
import { useState, useEffect } from "react";


const ProductSection = ({allProducts}) => {   

  return (
    <div className = "product-container">
        {allProducts.map(product => (
            
        <div className = "image-card">
        <div  className = "image-bar" >
                < a href={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
                </a>
                <div >
                    <h2  className = "offer-badge">{product.offer}</h2>
                    <h3> {product.name}</h3>
                    <p>₹{product.price}</p>
                    <p   className = "original-price">₹{product.originalPrice}</p>                    
                <a href = {`/product/${product.id}`}>
                    <button className="button">View Product</button>
                </a>  
                </div>          
            </div>
        </div>
        ))}
    </div>

    )
}
export default ProductSection
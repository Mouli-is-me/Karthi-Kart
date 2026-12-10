import React from 'react'
import "../Styles/Productpage.css";
import { useParams } from "react-router-dom";


const ProductInfo = ({allProducts}) => {
    const { id } = useParams();
  return (
         
        <div className="product-page">
            <div className="product-image">
            <img src={allProducts[id-1]?.image ? allProducts[id-1].image : ""} alt={allProducts[id-1]?.name ? allProducts[id-1].name : ""} />
            </div>

            <div className="product-details">
            <h1>{allProducts[id-1]?.name ? allProducts[id-1].name : ""}</h1>

            <h2>₹{allProducts[id-1]?.price ? allProducts[id-1].price : ""}</h2>

            <h3 className="original-price">₹{allProducts[id-1]?.originalPrice ? allProducts[id-1].originalPrice : ""}</h3>

            <h3>Product Description</h3>

            <p> {allProducts[id-1]?.description ? allProducts[id-1].description : "No description available."}</p>

            <h3>Specifications</h3>

            <p>Type: Sunglasses</p>
            <p>Frame: Silver</p>
            <p>Gender: Unisex</p>

            <button>Add to Cart</button>
            <button>Buy Now</button>
            </div>
        </div>
    
  )
}

export default ProductInfo
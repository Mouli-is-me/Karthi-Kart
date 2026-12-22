import React from 'react'
import "../Styles/Productpage.css";
import { useParams } from "react-router-dom";


const ProductInfo = ({allProducts}) => {
    const { id } = useParams();
    const selectedProduct = allProducts.find((product) => product.id === Number(id));
  return (
         selectedProduct &&(
        <div className="product-page">
            <div className="product-image">
            <img src={selectedProduct?.image ? selectedProduct.image : ""} alt={selectedProduct?.name ? selectedProduct.name : ""} />
            </div>

            <div className="product-details">
            <h1>{selectedProduct?.name ? selectedProduct.name : ""}</h1>

            <h2>₹{selectedProduct?.price ? selectedProduct.price : ""}</h2>

            <h3 className="original-price">₹{selectedProduct?.originalPrice ? selectedProduct.originalPrice : ""}</h3>

            <h3>Product Description</h3>

            <p> {selectedProduct?.description ? selectedProduct.description : "No description available."}</p>

            <h3>Specifications</h3>

            <p>Type: {selectedProduct?.type ? selectedProduct.type : "No type available."}</p>
            <p>Material: {selectedProduct?.Material ? selectedProduct.Material : "No material available."}</p>

            <button>Add to Cart</button>
            <button>Buy Now</button>
            </div>
        </div>
    
  )
)
}

export default ProductInfo
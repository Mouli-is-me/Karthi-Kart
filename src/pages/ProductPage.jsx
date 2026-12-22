import React from "react";
import ProductInfo from "../components/ProductInfo";



function ProductPage({allProducts}) {

  return (
    <>
      <div>
       
        <ProductInfo allProducts={allProducts} />
      
      </div>
    </>
  );
}


export default ProductPage;

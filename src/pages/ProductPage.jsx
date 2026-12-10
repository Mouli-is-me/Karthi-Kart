import React from "react";
import ProductInfo from "../components/ProductInfo";
import TopBar from "../components/TopBar";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";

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

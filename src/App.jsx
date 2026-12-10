import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import AddProduct from "./pages/AddProduct";
import { useState ,useCallback,useEffect } from "react";
import Products from "./data/Products";
import TopBar from "./components/TopBar";
import SearchBar from "./components/SearchBar";
import Navbar from "./components/Navbar";



function App() {

  const [allProducts, setAllProducts] = useState([]);

 useEffect(() => {}, []); 

  useEffect(() => {

     if (localStorage.getItem("products")) {
       setAllProducts(JSON.parse(localStorage.getItem("products")));
     }else{
      localStorage.setItem("products", JSON.stringify(Products));
   
     }
  }, []);

  useCallback(() => {}, []);


  const addProduct = useCallback((newProduct) => {
    setAllProducts([...allProducts, newProduct]);
    localStorage.setItem("products", JSON.stringify([...allProducts, newProduct]));
  }, [allProducts]);

  console.log(allProducts, " the all products are ");

  return(

    <>
       <BrowserRouter>
       <div>
         <TopBar />
          <SearchBar />
          <Navbar /> 
       </div>
        <Routes>
          <Route path="/" element={<Home allProducts={allProducts} />} />
          <Route path="/product/:id" element={<ProductPage allProducts={allProducts} />} />
          <Route path="/add-product" element={<AddProduct addProduct={addProduct} />} />
        </Routes>


         
      </BrowserRouter>
    
    </>
    
  );
}

export default App;

      
import TopBar from "../components/TopBar";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
import ProductSection from "../components/ProductSection";






function Home({allProducts, deleteProduct,editProduct}) {


  return (
    <>
        <ProductSection allProducts={allProducts} deleteProduct={deleteProduct} editProduct={editProduct} />  

    </>
    
  );
}

export default Home;

      
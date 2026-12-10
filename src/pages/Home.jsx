import TopBar from "../components/TopBar";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
import ProductSection from "../components/ProductSection";




function Home({allProducts}) {


  return (
    <>
        <ProductSection allProducts={allProducts} />  

    </>
    
  );
}

export default Home;

      
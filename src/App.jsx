import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import AddProduct from "./pages/AddProduct";
import { useState ,useCallback,useEffect } from "react";
import Products from "./data/Products";
import TopBar from "./components/TopBar";
import SearchBar from "./components/SearchBar";
import Navbar from "./components/Navbar";





const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {

    const [allProducts, setAllProducts] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data) && data.length > 0) {
                    setAllProducts(
                        data.map((p) => ({
                            ...p,
                            image: p.image_url || p.image,
                        }))
                    );
                } else {
                    setAllProducts(Products);
                }
            })
            .catch(() => setAllProducts(Products));
    }, []);

    const addProduct = useCallback(async (newProduct) => {
        const payload = {
            name: newProduct.name,
            slug:
                newProduct.slug ||
                `${newProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
            description: newProduct.description || "",
            price: Number(newProduct.price),
            stock: Number(newProduct.stock || 10),
            category: newProduct.type || newProduct.category || "General",
            imageUrl: newProduct.image || newProduct.imageUrl || "",
        };

        try {
            const res = await fetch(`${API_URL}/api/products`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const saved = await res.json();
            const normalized = {
                ...newProduct,
                ...saved,
                image: saved.imageUrl || saved.image_url || newProduct.image,
            };
            setAllProducts((prev) => [normalized, ...prev]);
        } catch (err) {
            console.error("Failed to save product to database:", err);
        }
    }, []);

    const editProduct = async (updatedProduct) => {
        try {
            const payload = {
                name: updatedProduct.name,
                description: updatedProduct.description || "",
                price: Number(updatedProduct.price),
                stock: Number(updatedProduct.stock || 10),
                category: updatedProduct.category || updatedProduct.type || "General",
                imageUrl: updatedProduct.image || updatedProduct.image_url || "",
            };
            await fetch(`${API_URL}/api/products/${updatedProduct.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            setAllProducts((prev) =>
                prev.map((product) =>
                    product.id === updatedProduct.id
                        ? { ...product, ...updatedProduct, image: payload.imageUrl }
                        : product
                )
            );
        } catch (err) {
            console.error("Failed to update product:", err);
        }
    };

    const deleteProduct = async (productId) => {
        try {
            await fetch(`${API_URL}/api/products/${productId}`, {
                method: "DELETE",
            });
            setAllProducts((prev) => prev.filter((p) => p.id !== productId));
        } catch (err) {
            console.error("Failed to delete product:", err);
        }
    };

    return (
        <>
            <BrowserRouter>
                <div>
                    <TopBar />
                    <SearchBar />
                    <Navbar />
                </div>

                <Routes>
                    <Route
                        path="/"element={ <Home allProducts={allProducts} editProduct={editProduct} deleteProduct={deleteProduct} /> }
                    />

                    <Route
                        path="/product/:id" element={<ProductPage allProducts={allProducts} />}
                    />

                    <Route
                        path="/add-product" element={<AddProduct allProducts={allProducts} addProduct={addProduct} editProduct={editProduct} deleteProduct={deleteProduct}  />}
                    />
                    <Route 
                        path="/edit-product/:id" element={<AddProduct allProducts={allProducts} addProduct={addProduct} editProduct={editProduct} deleteProduct={deleteProduct} />}
                    />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;


import React, { useState, useEffect } from "react";
import "../Styles/AddProduct.css";
import { useNavigate, useParams } from "react-router-dom";

const AddProduct = ({ allProducts, addProduct, editProduct }) => {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = Boolean(id);

    const selectedProduct = allProducts?.find(
        (product) => product.id === Number(id)
    );

    const [product, setProduct] = useState({
        id: 0,
        name: "",
        price: "",
        originalPrice: "",
        offer: "",
        description: "",
        type: "",
        material: "",
        image: ""
    });

    useEffect(() => {
        if (isEditing && selectedProduct) {
            setProduct(selectedProduct);
        }
    }, [isEditing, selectedProduct]);

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {

            editProduct(product);
            alert("Product Updated Successfully!");

        } else {

            const storedProducts = JSON.parse(
                localStorage.getItem("products")
            ) || [];

            const newId = storedProducts.length > 0
                ? Math.max(...storedProducts.map((p) => Number(p.id))) + 1
                : 1;

            const newProduct = {
                ...product,
                id: newId
            };

            addProduct(newProduct);
            alert("Product Added Successfully!");
        }

        navigate("/");
    };

    if (isEditing && !selectedProduct) {
        return <h2>Product Not Found</h2>;
    }

    return (
        <>
            <form onSubmit={handleSubmit}>

                <div className="largeBox">

                    <div>
                        <input
                            className="FullBox custom-input searchbar-text"
                            type="text"
                            name="name"
                            placeholder="Product Name"
                            value={product.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="FullBox">

                       
                            <input
                                className="SmallBox custom-input searchbar-text inputSize"
                                type="number"
                                name="price"
                                placeholder="Offer Price"
                                value={product.price}
                                onChange={handleChange}
                                required
                            />
                        
                            <input
                                className="SmallBox custom-input searchbar-text inputSize"
                                type="number"
                                name="originalPrice"
                                placeholder="Original Price"
                                value={product.originalPrice}
                                onChange={handleChange}
                                required
                            />
                        

                    </div>

                    <div>
                        <input
                            className="FullBox custom-input searchbar-text inputSize"
                            type="number"
                            name="offer"
                            placeholder="Offer %"
                            value={product.offer}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            className="FullBox custom-input searchbar-text inputSize"
                            type="text" 
                            name="image"
                            placeholder="Image URL"
                            value={product.image}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <input
                            className="FullBox custom-input searchbar-text inputSize"
                            type="text"
                            name="description"
                            placeholder="Product Description"
                            value={product.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="FullBox">

                        <input
                            className="SmallBox custom-input searchbar-text"
                            type="text"
                            name="type"
                            placeholder="Product type"
                            value={product.type}
                            onChange={handleChange}
                        />

                        <input
                            className="SmallBox custom-input searchbar-text"
                            type="text"
                            name="material"
                            placeholder="Product Material"
                            value={product.material}
                            onChange={handleChange}
                        />

                    </div>

                    <div style={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "20px"
                    }}>

                        <button
                            type="submit"
                            className="addButton"
                        >
                            {isEditing ? "Update Product" : "Add Product"}
                        </button>

                    </div>

                </div>

            </form>
        </>
    );
};

export default AddProduct;

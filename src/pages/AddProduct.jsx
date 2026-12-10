
import React from 'react'
import "../Styles/AddProduct.css";
import { useState,useEffect } from "react";

const AddProduct = ({addProduct}) => {

        let a =  localStorage.getItem("products") ? JSON.parse(localStorage.getItem("products"))?.length : 1
        console.log(a);
      const [product, setProduct] = useState({
        id:a,
        name: "",
        price: "",
        originalPrice:"",
        offer: "",
        description:"",
        type: "",
        Material: "",
        image: "",
    });

        useEffect(() => {
        setProduct({
            ...product,
            id: localStorage.getItem("products") ? JSON.parse(localStorage.getItem("products")).length + 1 : 1,
        })},[]);

    const handleChange = (e) => {
        e.preventDefault();
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();


        console.log(product," the product is ");
        addProduct(product);

        alert("Product Added Successfully!");
            let a = localStorage.getItem("products") ? JSON.parse(localStorage.getItem("products")).length + 1 : 1
        setProduct({
            id: a,
            name: "",
            price: "",
            originalPrice:"",
            offer: "",
            description:"",
            type: "",
            Material: "",
            image: "",
        });
    };

    // const handleAddProduct = () => {
    //     setAddProducts((prevProducts) => [...prevProducts, product]);
    // }

    return (
        <>
            

            <form onSubmit={handleSubmit}>
            <div className="largeBox">
                <div >
                    <input
                        className="FullBox custom-input searchbar-text "
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={product.name}
                        onChange={handleChange}
                        
                    />
                </div>

                <div className="FullBox">
                    <div >
                        <input
                            className="SmallBox custom-input searchbar-text inputSize"
                            type="number"
                            name="price"
                            placeholder="Offer Price"
                            value={product.price}
                            onChange={handleChange}
                            
                        />
                    </div>

                    <div>
                        <input
                            className="SmallBox custom-input searchbar-text inputSize"
                            type="number"
                            name="originalPrice"
                            placeholder="Original Price"
                            value={product.originalPrice}
                            onChange={handleChange}
                            
                        />
                    </div>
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

                <div >
                    <input
                        className="FullBox custom-input searchbar-text inputSize"
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={product.image}
                        onChange={handleChange}
                        
                    />
                </div>

                <div >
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
                        className="SmallBox custom-input searchbar-text "
                        type="text"
                        name="type"
                        placeholder="Product type"
                        value={product.name}
                        onChange={handleChange}
                            
                        />
                <input
                        className="SmallBox custom-input searchbar-text "
                        type="text"
                        name="material"
                        placeholder="Product Material"
                        value={product.name}
                        onChange={handleChange}
                            
                        />
                </div>   

                <div style = {{display:"flex", justifyContent:"center", marginTop:"20px", }}>
                    <button onClick={handleSubmit} type="submit" className = "addButton" >Add Product</button>
                </div>
              </div> 

            </form>
        </>

    )
}

export default AddProduct;

import React from "react";
import "../Styles/TopBar.css";

function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="navbar-button">
          <div className="box-size">
            <a href="/" className="navbar-link">          
            <button>Home</button>
          </a>
          </div>
          <div className="box-size">
            <h3>Fashion</h3>
          </div>
          <div className="box-size">
            <h3>Mobiles</h3>
          </div>
          <div className="box-size">
            <h3>Electronics</h3>
          </div>
          <div className="box-size">
            <h3>Appliances</h3>
          </div>
        </div>
        <div className="navbar-button">
          <div className="box-size">
            <h3>Language</h3>
          </div>
          <div className="box-size">
            <h3>Cart</h3>
          </div>
          <a href="/add-product" className="navbar-link">          
            <button>Add-Product</button>
          </a>
          
        </div>
      </div>
    </>
  );
}

export default Navbar;

import React from "react";
import "../Styles/TopBar.css";

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbarBox">
        <h1 className="topbarButton">Karthi Kart</h1>
      </div>
      <div className="topbarBox">
        <div  className="topbarBox">
          <h1 className="topbarButton">Login</h1>
        </div>
        <div className="topbarBox">
          <h1 className="topbarButton">Location</h1>
        </div>
      </div>
    </div>
  );
};

export default TopBar ;
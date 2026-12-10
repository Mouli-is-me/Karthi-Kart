
import { useState } from 'react';
import "../Styles/TopBar.css";

function SearchBar() {

  const [search, setSearch] = useState("");

  const submitted = (event) => {
    event.preventDefault();
    console.log(search);
  }

  return (
    <>
      <div className="search-bar">

        <form onSubmit={submitted}>

          <input
            type="text"
            className="custom-input searchbar-text"
            placeholder="Search for products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="submit"
            className="custom-input searchbar-button"
            value="GO"
          />

        </form>

      </div>
    </>
  );
};

export default SearchBar;

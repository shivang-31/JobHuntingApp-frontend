import { useState } from "react";
import "../styles/dashboard.css";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;

    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <form className="search-form">
      <input
        className="search-input"
        type="text"
        placeholder="Search by company or role..."
        value={searchTerm}
        onChange={handleChange}
      />
    </form>
  );
}

export default SearchBar;
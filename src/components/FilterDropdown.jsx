import "../styles/dashboard.css";

function FilterDropdown({ options, onSelect }) {
  const handleChange = (e) => {
    onSelect(e.target.value);
  };

  return (
    <select
      className="filter-select"
      onChange={handleChange}
      defaultValue="All"
    >
      <option value="All">All Statuses</option>

      {options.map((option, index) => (
        <option
          key={index}
          value={option}
        >
          {option}
        </option>
      ))}
    </select>
  );
}

export default FilterDropdown;
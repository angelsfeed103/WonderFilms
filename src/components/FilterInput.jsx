
const FilterInput = ({ filter, onFilterChange }) => {
    return (
        <div className="filter">
            <input
                type="text"
                value={filter}
                placeholder="Filter series by name or genre"
                onChange={(e) => onFilterChange(e.target.value)}
            />
        </div>
    );
};

export default FilterInput;

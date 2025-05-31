import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
interface CheckboxFilterProps {
  categories: string[];
  descriptions: Record<string, string>;
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  viewModeButton?: React.ReactNode;
  "data-testid"?: string; // Add this prop to accept data-testid
}

const CheckboxFilter: React.FC<CheckboxFilterProps> = ({
  categories,
  descriptions,
  selectedCategories,
  setSelectedCategories,
  viewModeButton,
  "data-testid": testId, // Destructure it
}) => {

  const containerRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(localStorage.getItem("FiltersExpanded") === "true");
  const [height, setHeight] = useState("auto");

  useEffect(() => {
    if (containerRef.current) {
      setHeight(`${containerRef.current.offsetHeight}px`);
    }
  }, []);

  const allSelected = selectedCategories.length === categories.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedCategories([]); // Deselect all
    } else {
      setSelectedCategories(categories); // Select all
    }
  };

  const toggleCategory = (category: string) => {
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category) // Remove category
      : [...selectedCategories, category]; // Add category

    setSelectedCategories(updatedCategories);
  };


  return (
    <div
      ref={containerRef}
      onClick={() => {
        if (!expanded) {
            setExpanded(true); // Only expand if currently collapsed
            localStorage.setItem("FiltersExpanded", "true");
          }
      }}
      data-testid={testId} // Apply the passed data-testid here
      className={`rounded-lg shadow-md p-4 bg-white transition-all duration-300
        ${expanded ? "w-full sm:w-64" : "w-min cursor-pointer"}`}
      style={{ height }}
    >
      <div className="flex justify-between items-center">
        {expanded && <span className="text-lg font-bold" data-testid="filter-by-title">{ "Filter by" }</span>}
        <button
          onClick={() =>
            {
              setExpanded(!expanded)
              localStorage.setItem("FiltersExpanded", (!expanded).toString());
            }
          } // Clicking arrow toggles expanded state
          className="p-2 focus:outline-none"
          data-testid="filter-expand-collapse-button"
        >
          {expanded ? <ChevronLeft size={20} data-testid="filter-chevron-left"/> : <ChevronRight size={20} data-testid="filter-chevron-right"/>}
        </button>
      </div>
      {expanded && (
        <div className="mt-2 space-y-4" data-testid="filter-options-container">
          {/* Select All Checkbox */}
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 border-gray-400 rounded-sm"
              checked={allSelected}
              onChange={toggleAll}
              data-testid="filter-select-all-checkbox"
            />
            <span data-testid="filter-select-all-label">{"Select All"}</span>
          </label>

          {/* Individual Checkboxes */}
          {categories.map((category, index) => (
            <label key={index} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 border-gray-400 rounded-sm"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                data-testid={`filter-checkbox-${category.toLowerCase()}`} // Add dynamic data-testid (e.g., filter-checkbox-slow)
              />
              <span data-testid={`filter-label-${category.toLowerCase()}`}>{category}</span>
              {descriptions[category] && (
                <div className="relative group">
                  <Info size={16} className="text-gray-500 cursor-help" data-testid={`filter-info-icon-${category.toLowerCase()}`}/>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-700 text-white text-xs rounded py-1 px-2 z-10 whitespace-nowrap" data-testid={`filter-info-tooltip-${category.toLowerCase()}`}>
                    {descriptions[category]}
                  </div>
                </div>

              )}
            </label>
          ))}
        </div>
      )}

      {expanded && viewModeButton && (
        <div className="mt-10" data-testid="view-mode-button-container">{viewModeButton}</div>
      )}

    </div>
  );
};

export default CheckboxFilter;

import { FaSearch } from "react-icons/fa";

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search...",
  value,
  onChange,
}) => {
  return (
    <div className="relative w-full max-w-lg">
      <div className="flex items-center border-2 border-gray-300 rounded-full focus-within:ring-2 focus-within:ring-gray-300">
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-4 py-2 rounded-full focus:outline-none"
        />
        <FaSearch className="text-gray-500 w-5 h-5 mr-3" />
      </div>
    </div>
  );
};

export default SearchBar;

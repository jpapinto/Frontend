import logo from "../../../assets/images/logo.png";

const HorizontalNavbar = () => {
  return (
    <div>
        <header className="flex items-center justify-between p-4 bg-white">
        {/* Left side with logo */}
        <div className="flex items-center ml-20">
            <img src={logo} alt="Logo" className="h-12 w-12" />
            <span className="text-3xl font-bold ml-2">SmartVolt</span>
        </div>

        {/* Right side with buttons */}
        <div className="mr-20 flex space-x-4">
            <button className="px-4 py-2 bg-blue-primary text-white rounded hover:bg-blue-primary-hover cursor-pointer">
            Sign Out
            </button>
        </div>
        </header>

        {/* Bottom separator line */}
        <div className="border-t border-gray-300 mt-2 rounded-full"></div>
    </div>
  );
};

export default HorizontalNavbar;

import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

export default function Component() {
  return (
    <header className="flex items-center justify-between p-4 bg-white">
      {/* Left side with image */}
      <div className="flex items-center ml-20">
        <img src={logo} alt="Logo" className="h-12 w-12" />
        <span className="text-3xl font-bold ml-2">SmartVolt</span>
      </div>

      {/* Center navigation */}
      <nav className="flex-1">
        <ul className="flex justify-center space-x-14">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#service">Service</a>
          </li>
          <li>
            <a href="#feature">Ecosystem</a>
          </li>
          <li>
            <a href="#product">Performance</a>
          </li>
        </ul>
      </nav>

      {/* Right side with buttons */}
      <div className="mr-20 flex space-x-4">
        <Link
          to="/login"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 cursor-pointer"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 bg-blue-primary text-white rounded hover:bg-blue-primary-hover cursor-pointer"
        >
          Register
        </Link>
      </div>
    </header>
  );
}

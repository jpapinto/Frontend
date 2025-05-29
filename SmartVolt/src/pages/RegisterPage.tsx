import { Link } from "react-router-dom";
import LoginSignUpImage from "../assets/images/privacy.svg";
import Logo from "../assets/images/logo.png";
import RegisterForms from "../components/Register/RegisterForms";

export default function RegisterPage() {
  return (
    <div className="flex h-screen">
      {/* Left side with form */}
      <div className="flex-grow flex flex-col items-start justify-center px-8">
        {/* Logo and name aligned to the left */}
        <Link to="/" className="absolute top-8 flex items-center">
          <img src={Logo} alt="Logo" className="h-20 w-auto mr-4" />
          <h1 className="text-3xl font-semibold text-gray-900">
            SmartVolt
          </h1>
        </Link>

        {/* SignUp form, centered horizontally */}
        <div className="w-full flex justify-center">
            <RegisterForms />
        </div>
      </div>
      {/* Right side with image */}
      <div className="flex-none h-full w-auto hidden xl:block">
        <img src={LoginSignUpImage} alt="Sign Up" className="h-full object-cover" />
      </div>
    </div>
  );
}

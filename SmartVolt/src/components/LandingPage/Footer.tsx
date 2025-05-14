export default function Footer() {
  return (
    <footer className="bg-white py-8 mt-12 border-t-2 border-gray-300">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p>&copy; 2023 SmartVolt. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#privacy" className="hover:underline">
            Privacy Policy
          </a>
          <a href="#licensing" className="hover:underline">
            Licensing
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

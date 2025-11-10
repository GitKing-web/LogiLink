import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0A0F29] text-gray-400 py-12 relative overflow-hidden">
      {/* Animated wave pattern */}
      <div className="absolute inset-0 -top-10 bg-[url('/path/to/wave-pattern.svg')] bg-no-repeat bg-top bg-cover opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="flex flex-col items-start">
          <h1 className="text-2xl font-bold text-[#FFD600] mb-4">LogiLink</h1>
          <p className="text-sm">
            Connecting Africa’s businesses, riders, and customers with seamless logistics solutions.
          </p>
        </div>

        {/* Center Section */}
        <div className="flex flex-col items-center">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-[#FFD600] transition">FAQ</a></li>
            <li><a href="#" className="hover:text-[#FFD600] transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#FFD600] transition">Terms of Service</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center md:items-end">
          <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-[#FFD600] transition text-xl">
              <FaFacebookF />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#FFD600] transition text-xl">
              <FaTwitter />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#FFD600] transition text-xl">
              <FaInstagram />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#FFD600] transition text-xl">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-12 text-center text-sm border-t border-gray-700 pt-6">
        <p>
          Built by <span className="text-[#FFD600] font-semibold">KingStud.io</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
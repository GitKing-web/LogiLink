import { useEffect, useState } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    }
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    }

  }, []);
    return (
<nav className={`fixed z-99 top-0 left-0 w-full flex items-center justify-between px-6 py-4 transition-all duration-300 ${isScrolled ? 'bg-[#101820]/50 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <h1 className="font-bold text-xl tracking-wide text-amber-50">LogiLink</h1>
        <ul className="hidden md:flex gap-6 text-sm text-amber-50">
          <li><a href="/" className="hover:text-[#FFD600] transition">Home</a></li>
          <li><a href="#" className="hover:text-[#FFD600] transition">About</a></li>
          <li><a href="#" className="hover:text-[#FFD600] transition">Contact</a></li>
        </ul>
        <button className="bg-[#FFD600] text-black px-4 py-2 rounded-lg font-medium hover:opacity-80 transition">
          Get App
        </button>
      </nav>
    )
  }
  
  export default Navbar
  
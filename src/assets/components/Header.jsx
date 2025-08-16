function Header(){
    return(
<header className="bg-[#6F4E37] text-white px-6 py-4 shadow-md">
  <div className="max-w-7xl mx-auto flex items-center justify-between">

    <div className="text-2xl font-bold tracking-wider hover:scale-105 transition-transform duration-300">
     New Customer
    </div>


<nav className="hidden md:flex space-x-6 text-base font-medium text-[#f5e5d7]">
  <a href="#" className="transition-all duration-300 ease-in-out hover:text-[#FFD580] hover:scale-105"> Home</a>
  <a href="#" className="transition-all duration-300 ease-in-out hover:text-[#FFD580] hover:scale-105"> About </a>
  <a href="#" className="transition-all duration-300 ease-in-out hover:text-[#FFD580] hover:scale-105"> Services</a>
  <a href="#" className="transition-all duration-300 ease-in-out hover:text-[#FFD580] hover:scale-105"> Contact </a>
</nav>


  </div>
</header>

    );
};
export default Header;
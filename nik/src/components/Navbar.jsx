const Navbar = () => (
  <nav className="flex justify-between items-center px-8 py-4 border-b">
    <h1 className="text-2xl font-bold text-red-500 flex items-center">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvXYiYswAIKGNKhL4ynNMUkJIq_niI7kpGv_sMtZnm6HBCcro9JgPTdyh5m3HWCb3MkUE&usqp=CAU" className="w-6 h-6 mr-2" alt="Nike" />
      Nike
    </h1>
    <ul className="hidden md:flex space-x-6">
      <li><a href="#" className="hover:text-red-500">Home</a></li>
      <li><a href="#" className="hover:text-red-500">About Us</a></li>
      <li><a href="#" className="hover:text-red-500">Products</a></li>
      <li><a href="#" className="hover:text-red-500">Contact Us</a></li>
    </ul>
  </nav>
);

export default Navbar;



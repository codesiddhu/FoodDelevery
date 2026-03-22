import { useContext, useEffect } from "react";
import { Search, Hamburger, ShoppingCart } from "lucide-react";
import { dataContext } from "./useContext/UsecontextData";
import { food_items } from "../food";

function Navbar() {
  const { input, setInput, setCate,setshowcart } = useContext(dataContext);

  useEffect(() => {
    const newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    );
    setCate(newList);
  }, [input, setCate]);

  return (
    <div className="w-full h-[70px] flex items-center justify-between px-6 shadow-md">

      {/* Hamburger */}
      <div className="flex items-center justify-center w-[60px] h-[60px] bg-white rounded-full">
        <Hamburger className="w-10 h-10 text-green-500" />
      </div>

      {/* Search */}
      <div className="w-[50%] max-w-xl">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2 px-4 py-2 
                     border rounded-2xl shadow-sm"
        >
          <Search className="text-gray-500" />
          <input
            type="text"
            placeholder="Search food..."
            className="w-full outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
        </form>
      </div>

      {/* Cart */}
      <div className="relative w-[50px] h-[50px] flex items-center justify-center" onClick={()=>setshowcart(true)}>
        <span className="absolute -top-1 -right-1 bg-red-600 text-white 
                         text-xs px-1.5 rounded-full">
          0
        </span>
        <ShoppingCart className="w-7 h-7" />
      </div>
    </div>
  );
}

export default Navbar;
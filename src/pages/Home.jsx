import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../components/useContext/UsecontextData";
import Categories from "../components/Category";
import { X } from "lucide-react";
import Card2 from "../components/useContext/Card2";
import { useSelector } from "react-redux";

function Home() {
  const { cate, setCate, showcart, setshowcart } =
    useContext(dataContext);

  // ✅ CORRECT REDUX SELECTOR (ONLY ONCE)
  const cartItems = useSelector((state) => state.cart.items);

  // 🔹 CATEGORY FILTER
  function filterItems(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  return (
    <div className="relative">

      {/* NAVBAR */}
      <Navbar />

      {/* CATEGORY SECTION */}
      <div className="flex flex-wrap justify-center items-center mt-[80px] gap-5 mx-6">
        {Categories.map((item) => (
          <div
            key={item.id}
            onClick={() => filterItems(item.name)}
            className="flex flex-col items-center py-4 px-6 bg-amber-50 shadow-lg 
            rounded-2xl cursor-pointer transition-all duration-300
            hover:bg-green-500 hover:text-white"
          >
            <div className="text-3xl">{item.image}</div>
            <p className="mt-2 font-semibold">{item.name}</p>
          </div>
        ))}
      </div>

      {/* FOOD CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10 mx-10">
        {cate.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            name={item.food_name}
            category={item.food_category}
            type={item.food_type}
            image={item.food_image}
            price={item.price}
          />
        ))}
      </div>

      {/* OVERLAY */}
      {showcart && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setshowcart(false)}
        />
      )}

      {/* CART SLIDER */}
      <div
        className={`fixed top-0 right-0 w-[40vw] h-full bg-white z-50
        shadow-xl px-6 py-6 transition-transform duration-500 ease-in-out
        ${showcart ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex justify-between items-center border-b pb-3">
          <span className="text-green-600 text-lg font-semibold">
            Order Items
          </span>
          <X
            className="text-green-600 cursor-pointer hover:text-red-500"
            onClick={() => setshowcart(false)}
          />
        </header>

        {/* CART CONTENT */}
        <div className="mt-6 space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center">
              Cart is empty 🛒
            </p>
          ) : (
            cartItems.map((item) => (
              <Card2 key={item.id} item={item} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const Card = ({ id, name, category, type, image, price }) => {
  const dispatch = useDispatch();

  const handleAddDish = () => {
    dispatch(
      addToCart({
        id,
        name,
        image,
        price,
      })
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4">
      <img src={image} className="w-full h-[200px] object-cover" />
      <h2 className="text-center font-semibold mt-2">{name}</h2>
      <p className="text-center text-green-600 font-bold">₹{price}</p>

      <button
        onClick={handleAddDish}
        className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg"
      >
        Add Dish
      </button>
    </div>
  );
};

export default Card;
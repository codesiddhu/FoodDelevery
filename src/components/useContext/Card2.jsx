import React from "react";

const Card2 = ({ item }) => {
  return (
    <div className="flex justify-between items-center border p-3 rounded-lg">
      <div className="flex gap-3 items-center">
        <img
          src={item.image}
          className="w-[60px] h-[60px] object-cover rounded"
        />
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-500">
            Qty: {item.quantity}
          </p>
        </div>
      </div>

      <p className="font-bold text-green-600">
        ₹{item.price * item.quantity}
      </p>
    </div>
  );
};

export default Card2;
import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const ProductCard = ({ product, onAddToCart }) => {
  const { title, price, thumbnail, stock } = product;
  const [quantity, setQuantity] = useState(1);


  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
      {/* Image */}
      <div className="bg-gray-100 aspect-square">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">
          {title}
        </h3>

        <p className="text-lg font-bold text-indigo-600">${price}</p>

        {/* Quantity selector */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Quantity</span>
          <div className="flex items-center gap-2 border rounded-md">
            <button
              disabled={quantity === 1}
              className="p-1.5 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Minus size={16} />
            </button>
            <span className="w-6 text-center text-sm font-medium">
              {quantity}
            </span>
            <button
              disabled={quantity >= stock}
              className="p-1.5 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Add to cart */}
        <button className="mt-auto w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm font-medium transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

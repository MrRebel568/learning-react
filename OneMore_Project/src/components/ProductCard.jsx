import React from 'react'
import { Star, ShoppingCart } from 'lucide-react'

const ProductCard = ({ product }) => {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      {/* Image */}
      <div className="flex h-56 items-center justify-center bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col border-t border-gray-100 p-4">

        {/* Category */}
        <span className="mb-2 w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-600">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">
          {product.title}
        </h3>

        {/* Description */}
        <p className="mt-1 line-clamp-2 text-xs text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-700">{product.rating.rate}</span>
          <span className="text-xs text-gray-400">({product.rating.count})</span>
        </div>

        {/* Price + Button */}
        <div className="mt-4 flex items-center justify-between pt-1">
          <p className="text-xl font-bold text-gray-800">${product.price}</p>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
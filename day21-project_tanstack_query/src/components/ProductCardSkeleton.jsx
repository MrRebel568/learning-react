import React from 'react'

const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col animate-pulse">
      {/* Image placeholder */}
      <div className="bg-gray-200 aspect-square" />

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Title */}
        <div className="h-4 bg-gray-200 rounded w-3/4" />

        {/* Price */}
        <div className="h-6 bg-gray-200 rounded w-1/3" />

        {/* Quantity row */}
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-200 rounded w-16" />
          <div className="h-8 bg-gray-200 rounded w-24" />
        </div>

        {/* Add to cart button */}
        <div className="mt-auto h-9 bg-gray-200 rounded-md w-full" />
      </div>
    </div>
  )
}

export default ProductCardSkeleton
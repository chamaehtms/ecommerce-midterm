import React from 'react'

function Card({ product, addToCart }) {
  if (!product) return null

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
      <div className="w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-indigo-600 font-bold text-lg">${product.price}</span>
          <button
            onClick={() => addToCart && addToCart(product)}
            className="cursor-pointer bg-indigo-600 text-white text-sm px-3 py-1 rounded hover:bg-indigo-700 transition-colors"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card

import React from 'react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Sonic-X Pro',
    price: '$299',
    img: 'https://shop.leafstudios.in/cdn/shop/files/1_e1284e1b-9ae5-4ce1-bae3-b6daa8822d8e_1000x.png?v=1750667249',
    description: 'Professional grade noise cancellation and deep bass.',
  },
  {
    id: 2,
    name: 'Wireless Lite',
    price: '$149',
    img: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=500',
    description: 'Lightweight design with 40-hour battery life.',
  },
  {
    id: 3,
    name: 'Studio Master',
    price: '$399',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500',
    description: 'Flat frequency response for studio mixing.',
  },
];

export default function ProductList({ addToCart }) {
  return (
    <section className='bg-white py-16'>
      <div className='max-w-7xl mx-auto px-10'>
        <div className='flex justify-between items-end mb-12'>
          <div>
            <h2 className='text-3xl font-bold text-gray-900'>Our Collection</h2>
            <p className='text-gray-500 mt-2'>
              Premium sound engineered for your lifestyle.
            </p>
          </div>
          <button className='text-blue-600 font-semibold hover:underline'>
            View All
          </button>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10'>
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className='group bg-gray-50 rounded-2xl p-4 border border-transparent hover:border-blue-100 hover:shadow-xl transition-all duration-300'
            >
              <div className='relative overflow-hidden rounded-xl h-64'>
                <img
                  src={product.img}
                  alt={product.name}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />
                <div className='absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-bold shadow-sm'>
                  {product.price}
                </div>
              </div>

              <div className='mt-6 space-y-2'>
                <h3 className='text-xl font-bold text-gray-900'>
                  {product.name}
                </h3>
                <p className='text-gray-500 text-sm line-clamp-2'>
                  {product.description}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className='mt-4 w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-md hover:shadow-lg'
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

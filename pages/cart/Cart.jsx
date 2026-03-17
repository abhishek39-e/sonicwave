export default function Cart({ cartItems }) {
  const total = cartItems.reduce(
    (acc, item) => acc + parseFloat(item.price.replace('$', '')),
    0,
  );

  return (
    <div className='max-w-4xl mx-auto p-10'>
      <h1 className='text-3xl font-bold mb-8'>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className='text-gray-500'>Your cart is empty.</p>
      ) : (
        <div className='space-y-4'>
          {cartItems.map((item, index) => (
            <div
              key={index}
              className='flex justify-between items-center border-b pb-4'
            >
              <div className='flex items-center gap-4'>
                <img
                  src={item.img}
                  alt={item.name}
                  className='w-20 h-20 object-cover rounded'
                />
                <div>
                  <h3 className='font-bold'>{item.name}</h3>
                  <p className='text-gray-500 text-sm'>{item.price}</p>
                </div>
              </div>
            </div>
          ))}
          <div className='pt-6 text-right'>
            <h2 className='text-2xl font-bold'>Total: ${total}</h2>
            <button className='mt-4 bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700'>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

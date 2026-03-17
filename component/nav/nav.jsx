import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

// Added cartCount as a prop to show the dynamic number
export default function Navbar({ cartCount }) {
  return (
    <nav className='flex justify-between items-center p-6 bg-white shadow-sm sticky top-0 z-50'>
      <Link to='/'>
        <h1 className='text-2xl font-bold text-blue-600'>SonicWave</h1>
      </Link>

      <div className='space-x-8 font-medium'>
        <Link to='/' className='hover:text-blue-600'>
          Home
        </Link>
        <Link to='/about' className='hover:text-blue-600'>
          About
        </Link>
        <Link to='/contact' className='hover:text-blue-600'>
          Contact
        </Link>
      </div>

      {/* Wrapped the icon in a Link tag to make it functional */}
      <Link to='/cart' className='relative cursor-pointer group'>
        <ShoppingCart
          size={28}
          className='group-hover:text-blue-600 transition-colors'
        />

        {/* Only show the red bubble if there are items in the cart */}
        {cartCount > 0 && (
          <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce'>
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}

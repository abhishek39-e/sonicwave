import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='bg-gray-900 text-gray-300 pt-16 pb-8 px-10'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12'>
        {/* Brand Section */}
        <div className='space-y-4'>
          <h2 className='text-white text-2xl font-bold'>SonicWave</h2>
          <p className='text-sm leading-relaxed'>
            The world's leading audio technology delivered straight to your
            ears. Quality sound, anywhere.
          </p>
          <div className='flex space-x-4 pt-2'>
            <Facebook
              size={20}
              className='hover:text-blue-500 cursor-pointer'
            />
            <Twitter size={20} className='hover:text-blue-400 cursor-pointer' />
            <Instagram
              size={20}
              className='hover:text-pink-500 cursor-pointer'
            />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className='text-white font-semibold mb-4 text-lg'>Quick Links</h3>
          <ul className='space-y-2 text-sm'>
            <li>
              <a href='/' className='hover:text-white transition'>
                Home
              </a>
            </li>
            <li>
              <a href='/about' className='hover:text-white transition'>
                About Us
              </a>
            </li>
            <li>
              <a href='/products' className='hover:text-white transition'>
                Products
              </a>
            </li>
            <li>
              <a href='/cart' className='hover:text-white transition'>
                My Cart
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className='text-white font-semibold mb-4 text-lg'>Support</h3>
          <ul className='space-y-2 text-sm'>
            <li>
              <a href='#' className='hover:text-white transition'>
                Help Center
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Shipping Policy
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Returns
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className='space-y-4'>
          <h3 className='text-white font-semibold text-lg'>Contact Us</h3>
          <div className='flex items-center space-x-3 text-sm'>
            <Mail size={16} />
            <span>support@sonicwave.com</span>
          </div>
          <div className='flex items-center space-x-3 text-sm'>
            <Phone size={16} />
            <span>+1 (234) 567-890</span>
          </div>
        </div>
      </div>

      <div className='mt-16 pt-8 border-t border-gray-800 text-center text-xs'>
        <p>© 2026 SonicWave Audio Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}

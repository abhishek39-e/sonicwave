export default function Contact() {
  return (
    <div className='max-w-4xl mx-auto px-6 py-20'>
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold text-gray-900'>Get in Touch</h1>
        <p className='text-gray-600 mt-2'>
          Have questions about your order? We're here to help.
        </p>
      </div>

      <form className='bg-white p-8 rounded-2xl shadow-lg border border-gray-100'>
        <div className='grid md:grid-cols-2 gap-6 mb-6'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Full Name
            </label>
            <input
              type='text'
              className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition'
              placeholder='John Doe'
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Email Address
            </label>
            <input
              type='email'
              className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition'
              placeholder='john@example.com'
            />
          </div>
        </div>

        <div className='mb-6'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Subject
          </label>
          <select className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition'>
            <option>General Inquiry</option>
            <option>Order Support</option>
            <option>Technical Issue</option>
          </select>
        </div>

        <div className='mb-6'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Message
          </label>
          <textarea
            rows='5'
            className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition'
            placeholder='How can we help you?'
          ></textarea>
        </div>

        <button className='w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition duration-300'>
          Send Message
        </button>
      </form>
    </div>
  );
}

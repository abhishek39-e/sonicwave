export default function Hero() {
  return (
    <section className='bg-gray-100 py-20 px-10 flex flex-col md:flex-row items-center justify-between'>
      <div className='md:w-1/2 space-y-6'>
        <h2 className='text-5xl font-extrabold text-gray-900 leading-tight'>
          Immerse Yourself in <span className='text-blue-600'>Pure Sound.</span>
        </h2>
        <p className='text-lg text-gray-600'>
          Experience industry-leading noise cancellation and high-fidelity audio
          with the new Sonic-X100 series.
        </p>
        <button className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition'>
          Shop Now
        </button>
      </div>
      <div className='md:w-1/2 mt-10 md:mt-0'>
        <img
          src='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000'
          alt='Premium Headphones'
          className='rounded-2xl shadow-2xl'
        />
      </div>
    </section>
  );
}

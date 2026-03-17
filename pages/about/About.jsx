export default function About() {
  return (
    <div className='max-w-7xl mx-auto px-6 py-20'>
      <div className='grid md:grid-cols-2 gap-12 items-center'>
        <div>
          <h1 className='text-4xl font-bold text-gray-900 mb-6'>
            Our Sound Story
          </h1>
          <p className='text-gray-600 mb-4 leading-relaxed'>
            Founded in 2024, SonicWave started with a simple mission: to bridge
            the gap between studio-quality audio and everyday comfort.
          </p>
          <p className='text-gray-600 mb-6 leading-relaxed'>
            We believe that music is an experience, not just background noise.
            That’s why every pair of headphones we design undergoes rigorous
            acoustic testing to ensure you hear every note exactly as the artist
            intended.
          </p>
          <div className='grid grid-cols-2 gap-6'>
            <div className='bg-blue-50 p-4 rounded-lg'>
              <h4 className='font-bold text-blue-600 text-2xl'>10M+</h4>
              <p className='text-sm text-gray-500'>Happy Listeners</p>
            </div>
            <div className='bg-blue-50 p-4 rounded-lg'>
              <h4 className='font-bold text-blue-600 text-2xl'>50+</h4>
              <p className='text-sm text-gray-500'>Audio Awards</p>
            </div>
          </div>
        </div>
        <div className='rounded-2xl overflow-hidden shadow-xl'>
          <img
            src='https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000'
            alt='Audio Engineering'
            className='w-full h-full object-cover'
          />
        </div>
      </div>
    </div>
  );
}

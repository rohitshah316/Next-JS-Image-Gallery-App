import Image from 'next/image'

const HeroSection = () => {
  return (
    <section className='relative h-[60vh]'>
        <Image 
            src='/images/nature1.jpg'
            alt="Beautiful"
            fill
            priority
            className='object-cover'
        />

        <div className='absolute inset-0 bg-black/40 flex items-center justify-center'>
            <h2 className='text-white text-3xl md:text-5xl font-bold text-center px-4'>Explore Nature Through Images</h2>
        </div>
    </section>
  )
}

export default HeroSection
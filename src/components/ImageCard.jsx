import Image from 'next/image'

const ImageCard = ({image}) => {
  return (
    <div className=' group overflow-hidden rounded-xl shadow-lg bg-white hover:shadow-2xl transition duration-300'>
        <Image
            src={image.src}
            alt={image.title}
            width={400}
            height={300}
            className='w-full h-64 object-cover transition duration-500 group-hover:scale-110'
            sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw"
        />

        <div className="p-4">
            <h3 className="text-lg-font-semibold text-black">
                {image.title}
            </h3>
        </div>
    </div>
  )
}

export default ImageCard
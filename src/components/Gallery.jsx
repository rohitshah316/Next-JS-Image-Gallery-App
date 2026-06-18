import { galleryData } from "@/data/galleryData";
import ImageCard from "./ImageCard";

const Gallery = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
            Gallery Collection
        </h2>
<p className="text-center text-gray-600 mb-10">
  Explore optimized images powered by Next.js Image component.
</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryData.map((image)=>(
                <ImageCard key={image.id} image={image}/>
            ))}
        </div>
    </section>
  )
}

export default Gallery
import Image from 'next/image'

export type GalleryImage = {
  alt?: string
  id: number
  src: string
}

import SectionHeading from '@/components/page/SectionHeading'
import { cn } from '@/lib/utils'

type PhotoGalleryProps = {
  description: string
  images: GalleryImage[]
}

export default function PhotoGallery({
  description,
  images,
}: PhotoGalleryProps) {
  return (
    <section aria-labelledby="galeria-title" className="pt-24 lg:pt-36">
      <div className="site-container">
        <SectionHeading
          description={description}
          id="galeria-title"
          title="Os nossos espaços"
        />
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-16 lg:gap-4">
          {images.map((image, index) => (
            <li
              className={cn(
                'bg-surface relative aspect-[4/3] overflow-hidden rounded-2xl',
                index === 0 &&
                  'col-span-2 md:row-span-2 md:aspect-auto md:rounded-[2rem]'
              )}
              key={image.id}
            >
              <Image
                alt={image.alt ?? ''}
                className="object-cover"
                fill
                sizes={
                  index === 0
                    ? '(min-width: 1390px) 690px, (min-width: 768px) 50vw, 92vw'
                    : '(min-width: 1390px) 340px, (min-width: 768px) 25vw, 46vw'
                }
                src={image.src}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

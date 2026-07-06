'use client'

import { useState } from 'react'
import { CosmicImage } from '@/types'

interface RingGalleryProps {
  mainImage?: CosmicImage
  gallery: CosmicImage[]
  alt: string
}

export default function RingGallery({
  mainImage,
  gallery,
  alt,
}: RingGalleryProps) {
  const allImages: CosmicImage[] = []
  if (mainImage) allImages.push(mainImage)
  gallery.forEach((img) => allImages.push(img))

  const [activeIndex, setActiveIndex] = useState(0)

  if (allImages.length === 0) {
    return <div className="aspect-square bg-blush rounded-lg" />
  }

  const active = allImages[activeIndex]

  return (
    <div>
      <div className="aspect-square rounded-lg overflow-hidden bg-blush mb-4">
        {active && (
          <img
            src={`${active.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
            alt={alt}
            width={600}
            height={600}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square rounded-md overflow-hidden bg-blush border-2 transition-colors ${
                index === activeIndex ? 'border-gold' : 'border-transparent'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={`${alt} thumbnail ${index + 1}`}
                width={150}
                height={150}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
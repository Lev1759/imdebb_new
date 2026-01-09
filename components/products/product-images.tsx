'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface ProductImagesProps {
  photoUrls: string[];
  alt: string;
}

export function ProductImages({ photoUrls, alt }: ProductImagesProps) {
  const [selectedImage, setSelectedImage] = useState(photoUrls[0]);

  return (
    <div className="grid gap-4">
      <Card className="overflow-hidden rounded-lg">
        <div className="relative aspect-square w-full">
          <Image
            src={selectedImage}
            alt={alt}
            fill
            className="object-cover transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint="product image"
          />
        </div>
      </Card>
      <div className="grid grid-cols-5 gap-2">
        {photoUrls.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={cn(
              'overflow-hidden rounded-md border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
              selectedImage === image ? 'border-primary' : 'border-transparent'
            )}
          >
            <div className="relative aspect-square w-full">
              <Image
                src={image}
                alt={`${alt} thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="20vw"
                data-ai-hint="product thumbnail"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

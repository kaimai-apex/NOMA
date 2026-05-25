import { ImageGallery } from "@/components/shared/ImageGallery";

interface TourGalleryProps {
  images: string[];
  title: string;
}

export function TourGallery({ images, title }: TourGalleryProps) {
  if (!images?.length) return null;
  return (
    <section>
      <h2 className="mb-6 font-serif text-2xl">Gallery</h2>
      <ImageGallery images={images} alt={title} />
    </section>
  );
}

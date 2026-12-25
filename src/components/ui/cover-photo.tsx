import Image from "next/image";
import type { Photo } from "@/content/site";

type CoverPhotoProps = {
  photo: Photo;
  /** Width of the uncropped photo, which is wider than its frame when the sides are cropped. */
  sizes: string;
  className?: string;
  imageClassName?: string;
  isLeading?: boolean;
};

export const CoverPhoto = ({
  photo,
  sizes,
  className = "",
  imageClassName = "",
  isLeading = false,
}: CoverPhotoProps) => (
  <div className={`relative overflow-hidden bg-sand ${className}`}>
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      preload={isLeading}
      fetchPriority={isLeading ? "high" : undefined}
      className={`object-cover ${imageClassName}`}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  </div>
);

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PhotoAsset } from '../data/photography';
import { getOptimizedPhotoSrc } from '../utils/photoOptimization';

interface PhotoGridProps {
  photos: PhotoAsset[];
}

const PhotoGrid: React.FC<PhotoGridProps> = ({ photos }) => {
  const location = useLocation();

  const buildImageViewPath = (src: string, title: string): string => {
    const query = new URLSearchParams({
      src,
      title,
      returnTo: location.pathname,
    });
    return `/photo/image?${query.toString()}`;
  };

  return (
    <div className="photo-grid-three">
      {photos.map((photo) => (
        <Link
          className="photo-grid-item-link"
          key={photo.src}
          to={buildImageViewPath(photo.src, photo.title)}
        >
          <img
            className="photo-thumb-grid-only"
            src={getOptimizedPhotoSrc(photo.src)}
            alt={photo.title}
            loading="lazy"
          />
        </Link>
      ))}
    </div>
  );
};

export default PhotoGrid;

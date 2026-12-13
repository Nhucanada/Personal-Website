import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PhotoAsset, PhotoProject } from '../data/photography';
import { getOptimizedPhotoSrc } from '../utils/photoOptimization';

interface PhotoGridProps {
  photos: PhotoAsset[];
  projects?: PhotoProject[];
  projectBasePath?: string;
}

const PhotoGrid: React.FC<PhotoGridProps> = ({ photos, projects, projectBasePath }) => {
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
      {projectBasePath &&
        projects?.map((project) => {
          const meta = [project.tag, project.client].filter(Boolean).join(' · ');
          return (
            <article className="photo-project-card" key={project.slug}>
              <Link className="photo-project-link" to={`${projectBasePath}/${project.slug}`}>
                <img
                  className="photo-project-cover"
                  src={getOptimizedPhotoSrc(project.coverSrc)}
                  alt={`${project.label} cover`}
                  loading="lazy"
                />
                <div className="photo-project-label">{project.label}</div>
                {meta && <div className="photo-project-meta">{meta}</div>}
              </Link>
            </article>
          );
        })}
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

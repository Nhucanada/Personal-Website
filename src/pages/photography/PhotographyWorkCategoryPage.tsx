import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { getWorkCategoryBySlug } from '../../data/photography';
import '../../styles/photography.css';

const PhotographyWorkCategoryPage: React.FC = () => {
  const { category } = useParams();
  const normalizedCategory = (category || '').toLowerCase();
  const matchedCategory = getWorkCategoryBySlug(normalizedCategory);

  if (
    !matchedCategory ||
    (matchedCategory.photos.length === 0 && !matchedCategory.projects?.length)
  ) {
    return <Navigate to="/photo/work" replace />;
  }

  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-back-row">
          <Link to="/photo/work" className="photo-back-link">
            <ArrowBackIcon fontSize="small" />
            back
          </Link>
        </div>
        <div className="photo-work-categories">
          <span>{matchedCategory.label}</span>
        </div>
        <PhotoGrid
          photos={matchedCategory.photos}
          projects={matchedCategory.projects}
          projectBasePath={`/photo/work/${matchedCategory.slug}`}
        />
      </section>
    </div>
  );
};

export default PhotographyWorkCategoryPage;

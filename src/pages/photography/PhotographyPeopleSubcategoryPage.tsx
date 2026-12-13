import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { getPeopleSubcategoryBySlug } from '../../data/photography';
import '../../styles/photography.css';

const PhotographyPeopleSubcategoryPage: React.FC = () => {
  const { subcategory } = useParams();
  const normalizedSlug = (subcategory || '').toLowerCase();
  const matched = getPeopleSubcategoryBySlug(normalizedSlug);

  if (!matched) {
    return <Navigate to="/photo/work/people" replace />;
  }

  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-back-row">
          <Link to="/photo/work/people" className="photo-back-link">
            <ArrowBackIcon fontSize="small" />
            back
          </Link>
        </div>
        <div className="photo-work-categories">
          <span>{matched.label}</span>
        </div>
        <PhotoGrid photos={matched.photos} />
      </section>
    </div>
  );
};

export default PhotographyPeopleSubcategoryPage;

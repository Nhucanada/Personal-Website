import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { peoplePhotos, peopleSubcategories } from '../../data/photography';
import '../../styles/photography.css';

const PhotographyPeoplePage: React.FC = () => {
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
          {peopleSubcategories.map((sub) => (
            <Link key={sub.slug} to={`/photo/work/people/${sub.slug}`}>
              {sub.label}
            </Link>
          ))}
        </div>
        <PhotoGrid photos={peoplePhotos} />
      </section>
    </div>
  );
};

export default PhotographyPeoplePage;

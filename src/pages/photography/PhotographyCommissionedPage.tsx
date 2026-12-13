import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { photoCommissioned } from '../../data/photography';
import '../../styles/photography.css';

const PhotographyCommissionedPage: React.FC = () => {
  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-back-row">
          <Link to="/photo/work" className="photo-back-link">
            <ArrowBackIcon fontSize="small" />
            back
          </Link>
        </div>
        <PhotoGrid
          photos={[]}
          projects={photoCommissioned}
          projectBasePath="/photo/work/commissioned"
        />
      </section>
    </div>
  );
};

export default PhotographyCommissionedPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import { photoCommissioned } from '../../data/photography';
import { getOptimizedPhotoSrc } from '../../utils/photoOptimization';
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
        <div className="photo-grid-three">
          {photoCommissioned.map((project) => {
            const meta = [project.tag, project.client].filter(Boolean).join(' · ');
            return (
              <article className="photo-project-card" key={project.slug}>
                <Link className="photo-project-link" to={`/photo/work/commissioned/${project.slug}`}>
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
        </div>
      </section>
    </div>
  );
};

export default PhotographyCommissionedPage;

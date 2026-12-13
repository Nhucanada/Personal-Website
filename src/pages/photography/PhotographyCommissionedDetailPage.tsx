import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { getCommissionedBySlug } from '../../data/photography';
import '../../styles/photography.css';

const PhotographyCommissionedDetailPage: React.FC = () => {
  const { projectSlug } = useParams();
  const normalizedSlug = (projectSlug || '').toLowerCase();
  const project = getCommissionedBySlug(normalizedSlug);

  if (!project) {
    return <Navigate to="/photo/work/commissioned" replace />;
  }

  const meta = [project.tag, project.client].filter(Boolean).join(' · ');

  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-back-row">
          <Link to="/photo/work/commissioned" className="photo-back-link">
            <ArrowBackIcon fontSize="small" />
            back
          </Link>
        </div>
        <div className="photo-work-categories photo-work-heading">
          <span>{project.label}</span>
          {meta && <span className="photo-work-subtitle">{meta}</span>}
        </div>
        <PhotoGrid photos={project.photos} />
      </section>
    </div>
  );
};

export default PhotographyCommissionedDetailPage;

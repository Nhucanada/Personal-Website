import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowBackIcon } from '../../components/Icons';
import PhotoGrid from '../../components/PhotoGrid';
import { PhotoProject } from '../../data/photography';
import '../../styles/photography.css';

interface PhotographyProjectDetailPageProps {
  backTo: string;
  getProjectBySlug: (slug: string) => PhotoProject | undefined;
}

const PhotographyProjectDetailPage: React.FC<PhotographyProjectDetailPageProps> = ({
  backTo,
  getProjectBySlug,
}) => {
  const { projectSlug } = useParams();
  const normalizedSlug = (projectSlug || '').toLowerCase();
  const project = getProjectBySlug(normalizedSlug);

  if (!project) {
    return <Navigate to={backTo} replace />;
  }

  const meta = [project.tag, project.client].filter(Boolean).join(' · ');

  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-back-row">
          <Link to={backTo} className="photo-back-link">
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

export default PhotographyProjectDetailPage;

import React from 'react';
import { Link } from 'react-router-dom';
import PhotoGrid from '../../components/PhotoGrid';
import { portfolioPhotos, workCategories } from '../../data/photography';
import '../../styles/photography.css';

const workCategoryPaths: Record<string, string> = {
  people: '/photo/work/people',
  commissioned: '/photo/work/commissioned',
};

const PhotographyPortfolioPage: React.FC = () => {
  return (
    <div className="photo-site">
      <section className="photo-body">
        <div className="photo-work-categories">
          {workCategories.map((category) => (
            <Link
              key={category.slug}
              to={workCategoryPaths[category.slug] ?? `/photo/work/${category.slug}`}
            >
              {category.label}
            </Link>
          ))}
        </div>
        <PhotoGrid photos={portfolioPhotos} />
      </section>
    </div>
  );
};

export default PhotographyPortfolioPage;

import React from 'react';

const LoadingSkeleton = () => {
  const skeletons = Array(8).fill(0);

  return (
    <div className="movies-grid">
      {skeletons.map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-poster"></div>
          <div className="skeleton-info">
            <div className="skeleton-line title"></div>
            <div className="skeleton-line text"></div>
            <div className="skeleton-line text"></div>
            <div className="skeleton-line button"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;

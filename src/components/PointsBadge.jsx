import React from 'react';

const PointsBadge = ({ points }) => {
  return (
    <div className="points-badge">
      ⭐ {points} pontos
    </div>
  );
};

export default PointsBadge;
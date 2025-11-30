import React from 'react';
import PlantCard from './PlantCard';

function PlantList({ plants, onSoldOut, onUpdatePrice, onDelete }) {
  return (
    <div className="plant-list" style={{ display: 'flex', flexWrap: 'wrap' }}>
      {plants.map(plant => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onSoldOut={onSoldOut}
          onUpdatePrice={onUpdatePrice}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default PlantList;
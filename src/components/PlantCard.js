import React, { useState } from 'react';

function PlantCard({ plant, onSoldOut, onUpdatePrice, onDelete }) {
  const [editPrice, setEditPrice] = useState(plant.price);

  return (
    <div className={`plant-card ${plant.soldOut ? 'sold-out' : ''}`} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem', borderRadius: '8px' }}>
      <img src={plant.image} alt={plant.name} style={{ width: '100px', height: '100px' }} />
      <h3>{plant.name}</h3>
      <p>Price: ${plant.price.toFixed(2)}</p>

      <button onClick={() => onSoldOut(plant.id)}>
        {plant.soldOut ? 'Available' : 'Sold Out'}
      </button>

      <div style={{ marginTop: '0.5rem' }}>
        <input
          type="number"
          value={editPrice}
          onChange={(e) => setEditPrice(Number(e.target.value))}
        />
        <button onClick={() => onUpdatePrice(plant.id, editPrice)}>Update Price</button>
      </div>

      <button onClick={() => onDelete(plant.id)} style={{ marginTop: '0.5rem', background: 'red', color: 'white' }}>
        Delete
      </button>
    </div>
  );
}

export default PlantCard;
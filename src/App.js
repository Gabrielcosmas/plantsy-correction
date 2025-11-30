import React, { useEffect, useState } from 'react';
import './App.css';
import PlantList from './components/PlantList';
import PlantForm from './components/PlantForm';

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch all plants from backend on load
  useEffect(() => {
    fetch('http://localhost:6001/plants')
      .then(res => res.json())
      .then(data => setPlants(data));
  }, []);

  // Add a new plant
  const handleAddPlant = (newPlant) => {
    fetch('http://localhost:6001/plants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPlant),
    })
      .then(res => res.json())
      .then(addedPlant => setPlants([...plants, addedPlant]));
  };

  // Toggle sold out status
  const handleSoldOut = (id) => {
    setPlants(plants.map(p => p.id === id ? { ...p, soldOut: !p.soldOut } : p));
  };

  // Update price (Advanced Deliverable)
  const handleUpdatePrice = (id, newPrice) => {
    fetch(`http://localhost:6001/plants/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: newPrice }),
    })
      .then(res => res.json())
      .then(updatedPlant => {
        setPlants(plants.map(p => p.id === id ? updatedPlant : p));
      });
  };

  // Delete a plant (Advanced Deliverable)
  const handleDeletePlant = (id) => {
    fetch(`http://localhost:6001/plants/${id}`, {
      method: 'DELETE',
    }).then(() => {
      setPlants(plants.filter(p => p.id !== id));
    });
  };

  // Filter plants by search term
  const filteredPlants = plants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Plantsy Admin</h1>

      {/* Form to add new plants */}
      <PlantForm onAddPlant={handleAddPlant} />

      {/* Search input */}
      <input
        type="text"
        placeholder="Search plants..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ margin: '1rem 0', padding: '0.5rem', width: '100%' }}
      />

      {/* Display all plants */}
      <PlantList
        plants={filteredPlants}
        onSoldOut={handleSoldOut}
        onUpdatePrice={handleUpdatePrice}
        onDelete={handleDeletePlant}
      />
    </div>
  );
}

export default App;
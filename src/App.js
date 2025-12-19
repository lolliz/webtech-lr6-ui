// src/App.js
import React, { useState, useEffect } from 'react';

const API_BASE = 'https://localhost:7100/api/cars';

function App() {
  const [cars, setCars] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  // Загрузка всех автомобилей
  const loadAllCars = async () => {
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();
      setCars(data.$values || data);
    } catch (err) {
      alert('Ошибка загрузки: ' + err.message);
    }
  };

  // Поиск по ID
  const searchCarById = async () => {
    if (!searchId) return loadAllCars();
    try {
      const response = await fetch(`${API_BASE}/${searchId}`);
      if (!response.ok) throw new Error('Автомобиль не найден');
      const car = await response.json();
      setCars([car]);
    } catch (err) {
      alert(err.message);
    }
  };

  // Удаление
  const handleDelete = async (id) => {
    if (!window.confirm('Удалить автомобиль?')) return;
    try {
      await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      loadAllCars();
    } catch (err) {
      alert('Ошибка удаления: ' + err.message);
    }
  };

  // Начать редактирование
  const handleEdit = (car) => {
    setEditingId(car.id);
    setFormData({ ...car });
  };

  // Отмена редактирования
  const handleCancel = () => {
    setEditingId(null);
  };

  // Сохранение изменений
  const handleSave = async () => {
    try {
      const response = await fetch(`${API_BASE}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert('Автомобиль обновлён!');
        setEditingId(null);
        loadAllCars();
      } else {
        throw new Error('Ошибка обновления');
      }
    } catch (err) {
      alert('Ошибка: ' + err.message);
    }
  };

  // Изменение полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Загрузить все при старте
  useEffect(() => {
    loadAllCars();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>Список автомобилей</h1>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="number"
          placeholder="ID автомобиля"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button onClick={searchCarById} style={{ padding: '8px 16px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px' }}>
          Найти
        </button>
        <button onClick={loadAllCars} style={{ padding: '8px 16 p x', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px' }}>
          Показать все
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {cars.map(car => (
          <div key={car.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {editingId === car.id ? (
              // Форма редактирования
              <div>
                <input name="firm" value={formData.firm || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="model" value={formData.model || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="year" type="number" value={formData.year || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="power" type="number" value={formData.power || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="color" value={formData.color || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="price" type="number" step="0.01" value={formData.price || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />
                <input name="dealerID" type="number" value={formData.dealerID || ''} onChange={handleChange} style={{ width: '100%', margin: '4px 0', padding: '6px' }} />

                <div style={{ marginTop: '10px' }}>
                  <button onClick={handleSave} style={{ marginRight: '5px', backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '5px 10px' }}>Сохранить</button>
                  <button onClick={handleCancel} style={{ backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '5px 10px' }}>Отмена</button>
                </div>
              </div>
            ) : (
              // Карточка просмотра
              <>
                <img
                  src={`https://placehold.co/300x200?text=${encodeURIComponent(car.model || 'Auto')}`}
                  alt={car.model}
                  style={{ width: '100%', height: '150px', objectFit: 'cover', marginBottom: '10px' }}
                />
                <h3>{car.firm} {car.model} ({car.year})</h3>
                <p><strong>Мощность:</strong> {car.power} л.с.</p>
                <p><strong>Цвет:</strong> {car.color}</p>
                <p><strong>Цена:</strong> {car.price} ₽</p>
                <p><strong>Дилер ID:</strong> {car.dealerID}</p>
                <button onClick={() => handleEdit(car)} style={{ marginRight: '5px', backgroundColor: '#f39c12', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>
                  Редактировать
                </button>
                <button onClick={() => handleDelete(car.id)} style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>
                  Удалить
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/FilterBar.css';

function FilterBar() {
  const [filters, setFilters] = useState({
    category: '',
    organ: '',
    province: '',
  });
  const [options, setOptions] = useState({
    categories: [],
    organs: [],
    provinces: [],
  });

  useEffect(() => {
    fetchFilterOptions();
  }, []);

  const fetchFilterOptions = async () => {
    try {
      const response = await api.get('/api/tenders/filters');
      setOptions(response.data);
    } catch (error) {
      console.error('Failed to fetch filter options:', error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (filterObj) => {
    const params = new URLSearchParams();
    if (filterObj.category) params.append('category', filterObj.category);
    if (filterObj.organ) params.append('organ', filterObj.organ);
    if (filterObj.province) params.append('province', filterObj.province);

    window.history.replaceState({}, '', `?${params.toString()}`);
  };

  const resetFilters = () => {
    setFilters({ category: '', organ: '', province: '' });
    window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <div className="filter-bar">
      <h2>Filter Tenders</h2>
      
      <div className="filter-controls">
        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {options.categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          name="organ"
          value={filters.organ}
          onChange={handleFilterChange}
          className="filter-select"
        >
          <option value="">All Organs of State</option>
          {options.organs.map((organ) => (
            <option key={organ} value={organ}>{organ}</option>
          ))}
        </select>

        <select
          name="province"
          value={filters.province}
          onChange={handleFilterChange}
          className="filter-select"
        >
          <option value="">All Provinces</option>
          {options.provinces.map((prov) => (
            <option key={prov} value={prov}>{prov}</option>
          ))}
        </select>

        <button onClick={resetFilters} className="reset-btn">
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default FilterBar;

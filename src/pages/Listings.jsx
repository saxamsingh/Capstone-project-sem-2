import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { properties, cities, bhkOptions, statusOptions, typeOptions } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import styles from './Listings.module.css';

export default function Listings() {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    city: searchParams.get('city') || 'All',
    status: 'All',
    type: 'All',
    bhk: 'All',
    search: searchParams.get('city') || '',
  });

  const [sortBy, setSortBy] = useState('default');

  const handleFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Filter logic using array methods
  let filtered = properties.filter(p => {
    const cityMatch = filters.city === 'All' || p.city === filters.city;
    const statusMatch = filters.status === 'All' || p.status === filters.status;
    const typeMatch = filters.type === 'All' || p.type === filters.type;
    const bhkMatch = filters.bhk === 'All' || p.bhk === Number(filters.bhk);
    const searchMatch =
      filters.search === '' ||
      p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.city.toLowerCase().includes(filters.search.toLowerCase());
    return cityMatch && statusMatch && typeMatch && bhkMatch && searchMatch;
  });

  // Sort logic
  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'area') filtered = [...filtered].sort((a, b) => b.area - a.area);

  const clearFilters = () => {
    setFilters({ city: 'All', status: 'All', type: 'All', bhk: 'All', search: '' });
    setSortBy('default');
  };

  return (
    <main className={styles.page}>
      <div className="container">

        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Browse</p>
            <h1 className={styles.title}>All Properties</h1>
          </div>
          <span className={styles.count}>{filtered.length} results</span>
        </div>

        {/* Search */}
        <div className={styles.searchRow}>
          <input
            type="text"
            placeholder="🔍  Search by name or city..."
            value={filters.search}
            onChange={e => handleFilter('search', e.target.value)}
            className={styles.searchInput}
          />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className={styles.select}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="area">Area: Largest First</option>
          </select>
        </div>

        {/* Filters */}
        <div className={styles.filterRow}>
          <FilterGroup label="City" options={cities} value={filters.city} onChange={v => handleFilter('city', v)} />
          <FilterGroup label="Status" options={statusOptions} value={filters.status} onChange={v => handleFilter('status', v)} />
          <FilterGroup label="Type" options={typeOptions} value={filters.type} onChange={v => handleFilter('type', v)} />
          <FilterGroup label="BHK" options={bhkOptions} value={filters.bhk} onChange={v => handleFilter('bhk', v)} />
          <button className={styles.clearBtn} onClick={clearFilters}>Clear All</button>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <p>🏚 No properties found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 60}ms` }}>
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className={styles.filterGroup}>
      <span className={styles.filterLabel}>{label}:</span>
      <div className={styles.pills}>
        {options.map(opt => (
          <button
            key={opt}
            className={`${styles.pill} ${String(value) === String(opt) ? styles.pillActive : ''}`}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { properties } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import PropertyCard from '../components/PropertyCard';
import styles from './Favorites.module.css';

export default function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  // Filter full properties array to only show saved ones
  const savedProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <main className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Your Collection</p>
            <h1 className={styles.title}>Saved Properties</h1>
          </div>
          {savedProperties.length > 0 && (
            <span className={styles.count}>{savedProperties.length} saved</span>
          )}
        </div>

        {savedProperties.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>♡</div>
            <h2 className={styles.emptyTitle}>No saved properties yet</h2>
            <p className={styles.emptyText}>
              Browse listings and tap the heart icon to save properties you love.
            </p>
            <button className={styles.browseBtn} onClick={() => navigate('/listings')}>
              Browse Listings
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {savedProperties.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

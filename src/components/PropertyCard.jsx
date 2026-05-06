import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../data/properties';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(property.id);

  return (
    <div className={styles.card}>
      <Link to={`/property/${property.id}`} className={styles.imageWrapper}>
        <img src={property.image} alt={property.title} className={styles.image} />
        <span className={`${styles.badge} ${property.status === 'For Rent' ? styles.rent : styles.sale}`}>
          {property.status}
        </span>
        <button
          className={`${styles.heart} ${fav ? styles.heartActive : ''}`}
          onClick={(e) => { e.preventDefault(); toggleFavorite(property.id); }}
          aria-label="Save property"
        >
          {fav ? '♥' : '♡'}
        </button>
      </Link>

      <div className={styles.body}>
        <p className={styles.type}>{property.type} · {property.city}</p>
        <h3 className={styles.title}>{property.title}</h3>

        <div className={styles.meta}>
          <span>🛏 {property.bedrooms} BHK</span>
          <span>🚿 {property.bathrooms} Bath</span>
          <span>📐 {property.area} sq.ft</span>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(property.price, property.status)}</span>
          <Link to={`/property/${property.id}`} className={styles.btn}>View</Link>
        </div>
      </div>
    </div>
  );
}

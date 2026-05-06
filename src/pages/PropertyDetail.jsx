import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { properties, formatPrice } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import styles from './PropertyDetail.module.css';

export default function PropertyDetail() {
  const { id } = useParams();  // React Router hook to get URL param
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const property = properties.find(p => p.id === Number(id));
  const [activeImg, setActiveImg] = useState(0);

  if (!property) {
    return (
      <div className={styles.notFound}>
        <p>Property not found.</p>
        <button onClick={() => navigate('/listings')}>Back to Listings</button>
      </div>
    );
  }

  const fav = isFavorite(property.id);

  return (
    <main className={styles.page}>
      <div className="container">

        {/* Back Button */}
        <button className={styles.back} onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* Image Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImg}>
            <img src={property.images[activeImg]} alt={property.title} />
            <span className={`${styles.statusBadge} ${property.status === 'For Rent' ? styles.rent : styles.sale}`}>
              {property.status}
            </span>
          </div>
          <div className={styles.thumbs}>
            {property.images.map((img, i) => (
              <div
                key={i}
                className={`${styles.thumb} ${activeImg === i ? styles.thumbActive : ''}`}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt="" />
              </div>
            ))}
          </div>
        </div>

        {/* Details Grid */}
        <div className={styles.detailGrid}>
          {/* Left: Info */}
          <div className={styles.info}>
            <p className={styles.typeCity}>{property.type} · {property.city}</p>
            <h1 className={styles.title}>{property.title}</h1>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}><span>🛏</span> {property.bedrooms} Bedrooms</div>
              <div className={styles.metaItem}><span>🚿</span> {property.bathrooms} Bathrooms</div>
              <div className={styles.metaItem}><span>📐</span> {property.area} sq.ft</div>
              <div className={styles.metaItem}><span>🏠</span> {property.type}</div>
            </div>

            <div className={styles.divider} />

            <h3 className={styles.subHeading}>About this Property</h3>
            <p className={styles.desc}>{property.description}</p>

            <div className={styles.divider} />

            <h3 className={styles.subHeading}>Amenities</h3>
            <div className={styles.amenities}>
              {property.amenities.map(a => (
                <span key={a} className={styles.amenity}>✓ {a}</span>
              ))}
            </div>
          </div>

          {/* Right: Price + CTA */}
          <div className={styles.sidebar}>
            <div className={styles.priceCard}>
              <p className={styles.priceLabel}>Listed Price</p>
              <p className={styles.price}>{formatPrice(property.price, property.status)}</p>

              <button
                className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
                onClick={() => toggleFavorite(property.id)}
              >
                {fav ? '♥ Saved to Favorites' : '♡ Save to Favorites'}
              </button>

              <button className={styles.contactBtn}>
                📞 Contact Agent
              </button>

              <div className={styles.infoBox}>
                <p>🏙 <strong>City:</strong> {property.city}</p>
                <p>📏 <strong>Area:</strong> {property.area} sq.ft</p>
                <p>🛏 <strong>BHK:</strong> {property.bhk}</p>
                <p>📌 <strong>Status:</strong> {property.status}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        <SimilarProperties current={property} />

      </div>
    </main>
  );
}

function SimilarProperties({ current }) {
  const navigate = useNavigate();
  const similar = properties
    .filter(p => p.city === current.city && p.id !== current.id)
    .slice(0, 3);

  if (similar.length === 0) return null;

  return (
    <div className={styles.similar}>
      <h2 className={styles.similarTitle}>More in {current.city}</h2>
      <div className={styles.similarGrid}>
        {similar.map(p => (
          <div
            key={p.id}
            className={styles.similarCard}
            onClick={() => { navigate(`/property/${p.id}`); window.scrollTo(0, 0); }}
          >
            <img src={p.image} alt={p.title} className={styles.similarImg} />
            <div className={styles.similarInfo}>
              <p className={styles.similarName}>{p.title}</p>
              <p className={styles.similarPrice}>{formatPrice(p.price, p.status)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

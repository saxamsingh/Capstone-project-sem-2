import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import styles from './Home.module.css';

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const featured = properties.filter(p => p.featured);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/listings?city=${search}`);
  };

  const stats = [
    { label: 'Properties Listed', value: '1,200+' },
    { label: 'Cities Covered', value: '12' },
    { label: 'Happy Clients', value: '3,400+' },
    { label: 'Years of Trust', value: '8' },
  ];

  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.heroEyebrow}>Premium Real Estate</p>
          <h1 className={styles.heroTitle}>
            Find Your <span className={styles.goldText}>Dream</span><br />Property
          </h1>
          <p className={styles.heroSub}>
            Curated luxury homes, villas & apartments across India's finest cities.
          </p>
          <form className={styles.searchBar} onSubmit={handleSearch}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              type="text"
              placeholder="Search by city — Mumbai, Bangalore, Gurgaon..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchBtn}>Explore</button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map(s => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>Hand-Picked</p>
              <h2 className={styles.sectionTitle}>Featured Properties</h2>
            </div>
            <button className={styles.viewAll} onClick={() => navigate('/listings')}>
              View All →
            </button>
          </div>
          <div className={styles.grid}>
            {featured.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>Ready to find your perfect home?</h2>
            <p className={styles.ctaSub}>Browse our full catalogue of properties across India.</p>
            <button className={styles.ctaBtn} onClick={() => navigate('/listings')}>
              Browse All Listings
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

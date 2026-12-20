'use client';
import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  HERO_VIDEO,
  LOGO_IMAGE,
  BRAND_INFO,
  SERVICE_PILLARS,
  JEWELRY_ITEMS,
  STYLE_CATEGORIES,
  SHOWCASE_HIGHLIGHTS,
} from '../src/data/inventory';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeCategory, setActiveCategory] = useState('All');
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [showAllPieces, setShowAllPieces] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [bagItems, setBagItems] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    return JEWELRY_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.gemstone.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.styleCode.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const visibleProducts = useMemo(() => {
    if (showAllPieces || filteredProducts.length <= 4) {
      return filteredProducts;
    }
    const list = [];
    for (let i = 0; i < 4; i += 1) {
      list.push(filteredProducts[(carouselOffset + i) % filteredProducts.length]);
    }
    return list;
  }, [filteredProducts, carouselOffset, showAllPieces]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCarouselOffset(0);
  };

  const scrollToSection = (id, categoryFilter = null) => {
    if (categoryFilter) {
      if (categoryFilter === 'Custom') {
        setAppointmentOpen(true);
        setMobileMenuOpen(false);
        return;
      }
      handleCategoryChange(categoryFilter);
    }
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToInquiryBag = (product) => {
    setBagItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product]
    );
    setFormNotice(`Added "${product.title}" to your Inquiry Tray.`);
    setTimeout(() => setFormNotice(''), 3200);
  };

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setActiveGalleryIdx(0);
  };

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    setFormNotice(
      'Thank you! Humphrey Jewellers will reply shortly via Instagram DM or your contact details.'
    );
    setAppointmentOpen(false);
    setTimeout(() => setFormNotice(''), 4200);
  };

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubmitted(true);
    setVipEmail('');
  };

  return (
    <div className="app-shell">
      {/* ==================== HEADER ==================== */}

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Left Tools */}
          <div className="header-left-tools">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={21} />
            </button>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="Visit Humphrey Jewellers Instagram"
              title="North East Based • @humphrey_jewellers"
            >
              <MapPin size={19} />
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Search jewellery"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={19} />
            </button>
          </div>

          {/* Center Navigation + Centered Logo */}
          <nav className="desktop-nav-center" aria-label="Primary navigation">
            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'All')}
              >
                INVENTORY
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Gold & Chains')}
              >
                GOLD &amp; CHAINS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Earrings')}
              >
                EARRINGS
              </button>
            </div>

            <a
              href="#top"
              className="logo-link"
              aria-label="Humphrey Jewellers Home"
            >
              <img
                src={LOGO_IMAGE}
                alt="Humphrey Jewellers"
                className="logo-img"
              />
            </a>

            <div className="nav-group">
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                RINGS
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('services')}
              >
                SERVICES
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => scrollToSection('buy-repairs')}
              >
                REPAIRS &amp; BUYING
              </button>
            </div>
          </nav>

          {/* Right Tools */}
          <div className="header-right-tools">
            <button
              type="button"
              className="icon-btn"
              aria-label="DM or Book Enquiry"
              onClick={() => setAppointmentOpen(true)}
            >
              <User size={19} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Saved pieces"
              onClick={() => scrollToSection('collection', 'All')}
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Inquiry Bag"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag size={19} />
              <span className="badge-count">{bagItems.length}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="search-dropdown">
            <div className="search-dropdown-inner">
              <Search size={17} color="#1e1e1e" />
              <input
                type="text"
                className="search-input"
                placeholder="Search 9ct gold, sterling silver, chains, earrings, rings..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAllPieces(true);
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Toast Notification */}
      {formNotice && (
        <div
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            zIndex: 250,
            backgroundColor: '#1e1e1e',
            color: '#f4ede2',
            padding: '0.85rem 1.25rem',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.28)',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid #cfa75e',
          }}
        >
          <Check size={16} />
          <span>{formNotice}</span>
        </div>
      )}

      {/* ==================== HERO VIDEO SECTION ==================== */}
      <section id="top" className="hero-section">
        <video
          className="hero-video"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">
            HUMPHREY JEWELLERS • NORTH EAST BASED • EST. 2024
          </p>
          <h1 className="hero-title">
            Fine Gold, Sterling Silver &amp; Bespoke Care
          </h1>
          <p className="hero-subtitle">
            Next Day Postage Tracked &amp; Insured • We Buy Gold &amp; Silver • Repairs Available
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn-pill-primary"
              onClick={() => scrollToSection('collection')}
            >
              Browse Inventory
            </button>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              DM Any Enquiry
            </button>
          </div>
        </div>
      </section>

      {/* ==================== BRAND STORY BAND ==================== */}
      <section id="story" className="story-band">
        <div className="story-inner">
          <h2 className="section-serif-heading">
            North East Based Independent Jewellers
          </h2>
          <p className="story-text">
            Established in 2024, <strong>Humphrey Jewellers</strong> brings
            personally curated 9ct yellow &amp; two-tone gold, hallmarked 925
            sterling silver, and standout everyday pieces straight to your door
            with <strong>Next Day Tracked &amp; Insured Postage</strong>.
          </p>
          <p className="story-text">
            Alongside our ready-to-ship collection,{' '}
            <strong>we buy gold &amp; silver</strong> at competitive rates and
            provide reliable <strong>jewellery repairs</strong>—DM{' '}
            <strong>{BRAND_INFO.instagramHandle}</strong> with any enquiries.
          </p>
        </div>
      </section>

      {/* ==================== FEATURED INVENTORY ==================== */}
      <section id="collection" className="collection-section">
        <div className="collection-container">
          <div className="collection-header">
            <h2 className="section-serif-heading">Our Inventory</h2>
            <div className="filter-pills">
              {['All', 'Gold & Chains', 'Necklaces & Pendants', 'Earrings', 'Rings'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${
                      activeCategory === cat ? 'active' : ''
                    }`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <p
              style={{
                textAlign: 'center',
                color: '#5a544a',
                padding: '2rem 0',
              }}
            >
              No pieces matched &ldquo;{searchQuery}&rdquo;. Try clearing your
              search.
            </p>
          ) : (
            <div className="carousel-wrapper">
              {!showAllPieces && filteredProducts.length > 4 && (
                <>
                  <button
                    type="button"
                    className="carousel-arrow prev"
                    aria-label="Previous pieces"
                    onClick={() =>
                      setCarouselOffset(
                        (prev) =>
                          (prev - 1 + filteredProducts.length) %
                          filteredProducts.length
                      )
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="carousel-arrow next"
                    aria-label="Next pieces"
                    onClick={() =>
                      setCarouselOffset(
                        (prev) => (prev + 1) % filteredProducts.length
                      )
                    }
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div className="product-grid">
                {visibleProducts.map((item) => {
                  const isSaved = wishlist.includes(item.id);
                  return (
                    <article key={item.id} className="product-card">
                      <div
                        className="product-media"
                        onClick={() => openQuickView(item)}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                        />
                        <span className="style-tag">{item.styleCode}</span>
                        <button
                          type="button"
                          className={`wishlist-float-btn ${
                            isSaved ? 'saved' : ''
                          }`}
                          aria-label={`Save ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(item.id);
                          }}
                        >
                          <Heart
                            size={16}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <h3
                        className="product-title"
                        onClick={() => openQuickView(item)}
                      >
                        {item.title}
                      </h3>
                      <p className="product-category">
                        {item.category} • {item.metal}
                      </p>
                      <p className="product-price">{item.priceLabel}</p>
                      <button
                        type="button"
                        className="product-quick-btn"
                        onClick={() => openQuickView(item)}
                      >
                        View &amp; Enquire
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {filteredProducts.length > 4 && (
            <div className="collection-footer-cta">
              <button
                type="button"
                className="btn-pill-primary"
                onClick={() => setShowAllPieces((prev) => !prev)}
              >
                {showAllPieces
                  ? 'Show Featured 4'
                  : `View All ${filteredProducts.length} Pieces`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== SHOP BY CATEGORY BAND ==================== */}
      <section className="style-band">
        <h2 className="section-serif-heading">Shop By Category</h2>
        <div className="style-grid">
          {STYLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="style-card"
              onClick={() => scrollToSection('collection', cat.id)}
            >
              <img src={cat.image} alt={cat.label} loading="lazy" />
              <div className="style-card-overlay">
                <span className="style-card-label">{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 50/50 SPLIT BUYING & REPAIRS ==================== */}
      <section id="buy-repairs" className="split-section">
        <div className="split-container">
          <div className="split-left">
            <h2 className="section-serif-heading">
              We Buy Gold &amp; Silver • Repairs Available
            </h2>
            <p>
              Have unwanted, broken, or heirloom gold and silver you no longer
              wear? <strong>Humphrey Jewellers</strong> offers fair, transparent
              valuations for 9ct, 18ct, 22ct gold and sterling silver.
            </p>
            <p>
              Need a ring resized, a chain soldered, or a clasp replaced? Our
              workshop repairs service restores your favourite pieces with care,
              backed by <strong>Next Day Tracked &amp; Insured Postage</strong>.
            </p>
            <button
              type="button"
              className="btn-pill-outline-light"
              onClick={() => setAppointmentOpen(true)}
            >
              Send Repair or Selling Enquiry
            </button>
          </div>
          <div className="split-right">
            <img
              src="/humpimages/855110226_122212664498455623_242799398852865322_n.jpg"
              alt="Humphrey Jewellers 9ct Two-Tone Gold Heart Creole Hoops"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ==================== SERVICE PILLARS ==================== */}
      <section id="services" className="heritage-section">
        <div className="heritage-container">
          <div className="heritage-header">
            <h2 className="section-serif-heading">
              The Humphrey Jewellers Standard
            </h2>
            <p className="heritage-sub">
              North East Based • Next Day Tracked &amp; Insured • DM Any Enquiries
            </p>
          </div>
          <div className="heritage-grid">
            {SERVICE_PILLARS.map((pillar) => (
              <article key={pillar.id} className="heritage-card">
                <div className="heritage-media">
                  <img
                    src={pillar.image}
                    alt={`${pillar.badge} — ${pillar.title}`}
                    loading="lazy"
                  />
                </div>
                <div className="heritage-body">
                  <div className="heritage-year">{pillar.badge}</div>
                  <h3 className="heritage-title">{pillar.title}</h3>
                  <p className="heritage-caption">{pillar.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CURATED SHOWCASE ==================== */}
      <section className="reels-section">
        <div className="reels-container">
          <div className="reels-header">
            <h2 className="section-serif-heading">Featured From Instagram</h2>
            <p className="reels-sub">
              Follow {BRAND_INFO.instagramHandle} • {BRAND_INFO.stats}
            </p>
          </div>
          <div className="reels-grid">
            {SHOWCASE_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="reel-card">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="reel-caption">
                  <span>{item.subtitle}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li>{BRAND_INFO.location}</li>
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram: {BRAND_INFO.instagramHandle}
                </a>
              </li>
              <li>{BRAND_INFO.stats}</li>
              <li>DM Us Any Enquiries</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#story">About Humphrey Jewellers</a>
              </li>
              <li>
                <a href="#services">Next Day Tracked &amp; Insured</a>
              </li>
              <li>
                <a href="#buy-repairs">We Buy Gold &amp; Silver</a>
              </li>
              <li>
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: 'inherit',
                  }}
                  onClick={() => setAppointmentOpen(true)}
                >
                  Jewellery Repairs Enquiry
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Inventory</h4>
            <ul>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Gold & Chains')}
                >
                  9ct Gold &amp; Chains
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Necklaces & Pendants')}
                >
                  Necklaces &amp; Pendants
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Earrings')}
                >
                  Earrings &amp; Studs
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={() => handleCategoryChange('Rings')}
                >
                  925 Silver Rings
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Promise</h4>
            <ul>
              <li>North East Based</li>
              <li>Next Day Tracked &amp; Insured</li>
              <li>We Buy Gold &amp; Silver</li>
              <li>Repairs Available</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Join our VIP List</h4>
            <form className="vip-form" onSubmit={handleVipSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <Mail size={18} />
              </button>
            </form>
            {vipSubmitted && (
              <p style={{ color: '#e5c787', marginBottom: '1rem' }}>
                Welcome to the Humphrey Jewellers VIP drop list.
              </p>
            )}
            <h4>Follow us</h4>
            <div className="social-row">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="Instagram"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <button
                type="button"
                className="social-pill"
                style={{ border: 'none', cursor: 'pointer' }}
                aria-label="Send Enquiry"
                onClick={() => setAppointmentOpen(true)}
              >
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Humphrey Jewellers • Est. 2024. All rights reserved.
          </span>
          <span>{BRAND_INFO.tagline}</span>
        </div>
      </footer>

      {/* ==================== MOBILE NAVIGATION DRAWER ==================== */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <img
                src={LOGO_IMAGE}
                alt="Humphrey Jewellers"
                style={{
                  height: '52px',
                  width: '52px',
                  borderRadius: '50%',
                  border: '2px solid #cfa75e',
                  objectFit: 'cover',
                }}
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'All')}
              >
                All Inventory
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Gold & Chains')}
              >
                9ct Gold &amp; Chains
              </button>
              <button
                type="button"
                onClick={() =>
                  scrollToSection('collection', 'Necklaces & Pendants')
                }
              >
                Necklaces &amp; Pendants
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Earrings')}
              >
                Earrings &amp; Studs
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection', 'Rings')}
              >
                925 Silver Rings
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
              >
                Postage, Buying &amp; Repairs
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAppointmentOpen(true);
                }}
              >
                DM Any Enquiry
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== PRODUCT QUICK-VIEW MODAL ==================== */}
      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>

            <div className="quickview-grid">
              <div>
                <img
                  src={
                    selectedProduct.gallery?.[activeGalleryIdx] ||
                    selectedProduct.image
                  }
                  alt={selectedProduct.title}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    backgroundColor: '#111111',
                  }}
                />
                {selectedProduct.gallery &&
                  selectedProduct.gallery.length > 1 && (
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        marginTop: '0.65rem',
                      }}
                    >
                      {selectedProduct.gallery.map((thumb, idx) => (
                        <button
                          key={thumb}
                          type="button"
                          onClick={() => setActiveGalleryIdx(idx)}
                          style={{
                            width: '56px',
                            height: '56px',
                            padding: 0,
                            borderRadius: '4px',
                            overflow: 'hidden',
                            border:
                              idx === activeGalleryIdx
                                ? '2px solid #cfa75e'
                                : '1px solid #e2d8c7',
                            cursor: 'pointer',
                          }}
                        >
                          <img
                            src={thumb}
                            alt={`${selectedProduct.title} view ${idx + 1}`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
              </div>

              <div>
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#5a544a',
                    marginBottom: '0.4rem',
                  }}
                >
                  {selectedProduct.category} • {selectedProduct.styleCode}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: '#1e1e1e',
                    lineHeight: 1.15,
                    marginBottom: '0.75rem',
                  }}
                >
                  {selectedProduct.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#181818',
                    lineHeight: 1.7,
                    marginBottom: '1rem',
                  }}
                >
                  {selectedProduct.description}
                </p>

                <div
                  style={{
                    borderTop: '1px solid #e2d8c7',
                    borderBottom: '1px solid #e2d8c7',
                    padding: '0.85rem 0',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    display: 'grid',
                    gap: '0.4rem',
                  }}
                >
                  <div>
                    <strong>Metal &amp; Purity:</strong> {selectedProduct.metal}
                  </div>
                  <div>
                    <strong>Detail &amp; Stones:</strong>{' '}
                    {selectedProduct.gemstone}
                  </div>
                  <div>
                    <strong>Delivery:</strong> Next Day Postage Tracked &amp;
                    Insured (UK)
                  </div>
                </div>

                <div
                  style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
                >
                  <button
                    type="button"
                    className="btn-pill-primary"
                    onClick={() => addToInquiryBag(selectedProduct)}
                  >
                    Add to Inquiry Tray
                  </button>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="product-quick-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.8rem 1.5rem',
                    }}
                  >
                    DM {BRAND_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ENQUIRY / REPAIRS / BUYING MODAL ==================== */}
      {appointmentOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setAppointmentOpen(false)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: '540px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setAppointmentOpen(false)}
              aria-label="Close enquiry form"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                color: '#1e1e1e',
                marginBottom: '0.4rem',
              }}
            >
              Enquire with Humphrey Jewellers
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#5a544a' }}>
              Enquire about any inventory piece, selling gold &amp; silver, or
              repairs—or DM us directly at {BRAND_INFO.instagramHandle}.
            </p>
            <form className="form-stack" onSubmit={handleAppointmentSubmit}>
              <input
                type="text"
                className="form-field"
                placeholder="Your Full Name"
                required
              />
              <input
                type="text"
                className="form-field"
                placeholder="Instagram Handle or Phone Number"
                required
              />
              <select className="form-field" defaultValue="Inventory">
                <option value="Inventory">Inventory Piece Enquiry</option>
                <option value="Sell Gold & Silver">Sell Gold &amp; Silver</option>
                <option value="Repairs">Jewellery Repairs</option>
                <option value="Postage">Next Day Tracked Postage</option>
              </select>
              <textarea
                rows={3}
                className="form-field"
                placeholder="Tell us the style code, ring size, repair details, or gold/silver weight..."
              />
              <button type="submit" className="btn-pill-primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== INQUIRY BAG MODAL ==================== */}
      {bagOpen && (
        <div className="modal-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: '520px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setBagOpen(false)}
              aria-label="Close inquiry bag"
            >
              <X size={18} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.9rem',
                color: '#1e1e1e',
                marginBottom: '0.75rem',
              }}
            >
              Your Inquiry Tray ({bagItems.length})
            </h3>
            {bagItems.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: '#5a544a' }}>
                Your inquiry tray is currently empty. Select any piece to
                request live pricing, ring sizing, or next-day tracked &amp;
                insured dispatch.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '0.85rem' }}>
                {bagItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid #e2d8c7',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '56px',
                        height: '56px',
                        objectFit: 'cover',
                        borderRadius: '4px',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#5a544a' }}>
                        {item.styleCode} • {item.metal}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() =>
                        setBagItems((prev) =>
                          prev.filter((p) => p.id !== item.id)
                        )
                      }
                      aria-label="Remove item"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn-pill-primary"
                  onClick={() => {
                    setBagOpen(false);
                    setAppointmentOpen(true);
                  }}
                >
                  Request Quote for Selected Pieces
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

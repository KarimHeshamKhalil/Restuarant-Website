'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { copy, restaurant } from '../data/restaurant';
import styles from './RestaurantSite.module.css';

type Lang = keyof typeof copy;

const whatsappUrl = `https://wa.me/${restaurant.whatsapp}`;

export function RestaurantSite() {
  const [lang, setLang] = useState<Lang>('en');
  const [open, setOpen] = useState(false);
  const t = copy[lang];
  const nav = [
    { label: t.home, href: '#home' },
    { label: t.menu, href: '#featured' },
    { label: t.location, href: '#location' },
    { label: t.contact, href: '#contact' },
  ];

  function toggleLanguage() {
    setLang(lang === 'en' ? 'ar' : 'en');
  }

  return (
    <main dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <header className="nav">
        <Link className="brand" href="/">
          {restaurant.shortName}<i>HOUSE</i>
        </Link>
        <nav aria-label="Primary navigation">
          {nav.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            className="insta"
            href={restaurant.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={19} />
          </a>
          <button className="language" onClick={toggleLanguage} type="button">
            {lang === 'en' ? 'ع' : 'EN'}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="mobile-nav">
            {nav.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              className="button button-orange"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.order}
            </a>
          </div>
        )}
      </header>

      <section id="home" className={`hero ${styles.hero}`}>
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> {t.heroEyebrow}
          </p>
          <h1 className={lang === 'en' ? styles.englishHeroTitle : styles.arabicHeroTitle}>
            {t.heroTitle.split('\n').map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h1>
          <p className="intro">{t.description}</p>
          <div className="actions">
            <Link className="button button-orange" href="/menu">
              {t.viewMenu} <ArrowUpRight size={18} />
            </Link>
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
              {t.order}
            </a>
          </div>
          <div className="review">
            <div className="avatars">
              <b>F</b>
              <b>H</b>
              <b>♥</b>
            </div>
            <span>
              <strong>4.9/5</strong>
              <small>
                <Star size={12} fill="currentColor" /> {t.lovedBy}
              </small>
            </span>
          </div>
        </div>
        <div className={`hero-photo ${styles.heroPhoto}`}>
          <Image
            src={'/images/loaded-fries.jpg'}
            alt="Flame House signature burger"
            fill
            priority
            className={styles.heroImage}
            sizes="(max-width: 768px) 150vw, 105vw"
          />
          <div className="photo-sticker">
            <b>{t.fresh}</b>
            <span>{t.everyDay.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</span>
          </div>
        </div>
      </section>

      <section id="featured" className="section featured">
        <div className="section-head">
          <div>
            <p className="eyebrow orange">{t.featuredLabel}</p>
            <h2>{t.featured}</h2>
          </div>
          <p>{t.featuredText}</p>
        </div>
        <div className="food-grid">
          {restaurant.food.map((item, index) => (
            <article className="food-card" key={item.name}>
              <div className={`food-image ${styles.foodImage}`}>
                <Image
                  src={item.image}
                  alt={t.food[index][0]}
                  fill
                  className={styles.foodImageAsset}
                  sizes="(max-width: 720px) 100vw, 33vw"
                />
                <span>0{index + 1}</span>
              </div>
              <div className="food-info">
                <div>
                  <h3>{t.food[index][0]}</h3>
                  <p>{t.food[index][1]}</p>
                </div>
                <b>{item.price}</b>
              </div>
            </article>
          ))}
        </div>
        <Link href="/menu" className="text-link">
          {t.viewMenu} <ArrowUpRight size={18} />
        </Link>
      </section>

      <section className="values">
        <div className="values-copy">
          <p className="eyebrow orange">{t.promiseLabel}</p>
          <h2>{t.why}</h2>
          <p>{t.promiseText}</p>
        </div>
        <div className="value-grid">
          <Value icon={<UtensilsCrossed />} title={t.values[0][0]} text={t.values[0][1]} />
          <Value icon={<Clock3 />} title={t.values[1][0]} text={t.values[1][1]} />
          <Value icon={<Sparkles />} title={t.values[2][0]} text={t.values[2][1]} />
          <Value icon={<ShieldCheck />} title={t.values[3][0]} text={t.values[3][1]} />
        </div>
      </section>

      <section id="location" className="location">
        <div className="location-card">
          <p className="eyebrow">{t.locationLabel}</p>
          <h2>{t.visit}</h2>
          <p className="address">
            <MapPin size={21} />
            {t.address}
          </p>
          <div className="hours">
            <h3>
              <Clock3 size={18} />
              {t.hours}
            </h3>
            {t.openingHours.map(([day, hours], index) => (
              <p key={day} className={index === 4 || index === 5 ? 'late' : ''}>
                <span>{day}</span>
                <b>{hours}</b>
              </p>
            ))}
          </div>
          <a
            href={restaurant.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-orange"
          >
            {t.getDirections}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="map-wrap">
          <iframe title="Flame House location" src={restaurant.mapEmbedUrl} loading="lazy" />
          <div className="map-label">
            <span>
              <MapPin size={20} />
            </span>
            <div>
              <strong>Flame House</strong>
              <small>{t.mapArea}</small>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <p className="eyebrow orange">{t.contactLabel}</p>
          <h2>
            {t.contactTitle}
            <br />
            <em>{t.contactTitleEmphasis}</em>
          </h2>
        </div>
        <div className="contact-links">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            <span className="contact-icon">W</span>
            <div>
              <small>{t.whatsappUs}</small>
              <strong>{t.orderNow}</strong>
            </div>
            <ArrowUpRight />
          </a>
          <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>
            <Phone />
            <div>
              <small>{t.call.toUpperCase()}</small>
              <strong>{restaurant.phone}</strong>
            </div>
            <ArrowUpRight />
          </a>
          <a href={restaurant.instagram} target="_blank" rel="noreferrer">
            <Instagram />
            <div>
              <small>{t.follow}</small>
              <strong>@flamehouse</strong>
            </div>
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <footer>
        <Link href="/" className="brand">
          {restaurant.shortName}<i>HOUSE</i>
        </Link>
        <p>
          © {new Date().getFullYear()} Flame House. {t.allRights}
        </p>
        <div>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a>
          <a href={restaurant.instagram} target="_blank" rel="noreferrer">{t.instagram}</a>
          <Link href="/menu">{t.menu}</Link>
        </div>
      </footer>

      <a className="floating-wa" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp">W</a>
    </main>
  );
}

function Value({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <article>
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

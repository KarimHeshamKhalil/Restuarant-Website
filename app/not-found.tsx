import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className="eyebrow orange">404 — NOT FOUND</p>
      <h1>That page is off the menu.</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link href="/" className="button button-orange">
        Back to Flame House
      </Link>
    </main>
  );
}

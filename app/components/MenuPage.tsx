'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronLeft, Download, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { restaurant } from '../data/restaurant';

export function MenuPage() {
  const [menuUrl, setMenuUrl] = useState('/menu');

  useEffect(() => {
    setMenuUrl(window.location.href);
  }, []);

  return (
    <main className="menu-page">
      <header className="menu-nav">
        <Link href="/" className="back">
          <ChevronLeft size={20} />
          Back to Flame House
        </Link>
        <Link href="/" className="brand">
          FLAME<i>HOUSE</i>
        </Link>
      </header>

      <section className="menu-heading">
        <p className="eyebrow orange">THE FULL LINE-UP</p>
        <h1>Our menu</h1>
        <p>Everything you crave, in one easy-to-browse menu.</p>
        <div className="actions">
          <a className="button button-orange" href={restaurant.menuPdf} download>
            <Download size={18} />
            Download menu
          </a>
          <a
            className="button button-dark"
            href={restaurant.menuPdf}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} />
            Open fullscreen
          </a>
        </div>
      </section>

      <section className="viewer-area">
        <div className="pdf-viewer">
          <object data={restaurant.menuPdf} type="application/pdf">
            <div className="pdf-fallback">
              <h2>Your menu PDF goes here</h2>
              <p>
                Replace <code>public/menu.pdf</code> with the restaurant’s final
                menu to show it in this viewer.
              </p>
              <a
                href={restaurant.menuPdf}
                target="_blank"
                rel="noreferrer"
                className="button button-orange"
              >
                Open menu
              </a>
            </div>
          </object>
        </div>

        <aside className="qr-card">
          <p>TAKE THE MENU WITH YOU</p>
          <QRCodeSVG value={menuUrl} size={180} level="H" includeMargin />
          <h2>
            Scan to view
            <br />
            our menu
          </h2>
          <small>Perfect for tables, takeout bags and posters.</small>
        </aside>
      </section>

      <p className="menu-help">
        Having trouble viewing the menu?{' '}
        <a href={restaurant.menuPdf} target="_blank" rel="noreferrer">
          Open it in a new tab <ExternalLink size={14} />
        </a>
      </p>
    </main>
  );
}

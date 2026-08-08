import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Flame House | Fast Food & Takeaway',
  description: 'Fresh smashed burgers, crispy chicken and loaded fries in New Cairo.',
  openGraph: {
    title: 'Flame House | Fast Food & Takeaway',
    description: 'Big flavour, cooked fresh.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

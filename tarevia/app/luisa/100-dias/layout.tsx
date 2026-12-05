import type { Metadata, Viewport } from 'next';
import './luisa.css';

export const metadata: Metadata = {
  title: {
    absolute: 'Para Luisa · Cien días',
  },
  description:
    'Una carta privada para Luisa: cien días, una selección y una historia que apenas comienza.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
  },
  openGraph: {
    title: 'Para Luisa · Cien días',
    description: 'Una carta privada de admisión a Hogwarts para Luisa.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#080b08',
  colorScheme: 'dark',
};

export default function LuisaRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}

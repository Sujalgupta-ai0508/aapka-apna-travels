import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title:'Aapka Apna Travels | Har Safar Mein, Aapka Apna', description:'Discover holidays, hotels and journeys with Aapka Apna Travels. Your journey, our responsibility.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

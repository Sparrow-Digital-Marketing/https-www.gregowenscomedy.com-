import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Greg Owens Comedy | Stand-up, Shows & Videos',description:'Meet Greg Owens. Stand-up comedy with heart, edge, and a knowing smile. Explore shows, watch Greg’s videos, and book Greg for your next event.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }

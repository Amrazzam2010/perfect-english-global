import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'Perfect English — Learn. Practice. Improve. Achieve.',description:'A Global AI-Powered English Learning & Assessment Platform'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl"><body className="bg-slate-50 text-navy">{children}</body></html>}

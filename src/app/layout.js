import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import UserProvider from '@/contexts/UserAuth'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'MyDormie - Find Your Perfect Hostel',
  description: 'Discover the best hostels in Islamabad for your comfort. We provide comprehensive listings and authentic reviews.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </UserProvider>
      </body>
    </html>
  )
}

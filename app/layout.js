import './globals.css'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'CodeShack Junior Guidance Platform',
  description: 'A platform for college juniors to get coding guidance from mentors',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}


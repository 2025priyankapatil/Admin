import type { Metadata } from 'next'
import '../styles.css'
import Layout from '../components/Layout'

export const metadata: Metadata = {
  title: 'Girls Hostel Admin',
  description: 'Hostel management portal',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}

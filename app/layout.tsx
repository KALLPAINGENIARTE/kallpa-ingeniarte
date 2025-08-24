import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'KALLPA INGENIARTE',
  description: 'Consultoría y asesoría en tesis musicales',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}

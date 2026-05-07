import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Invoice Auto-Collector — Automate Overdue Invoice Collection',
  description: 'Automate overdue invoice collection with smart, escalating reminders powered by Stripe, Resend, and Supabase.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2c25dbc0-8780-46c8-aa12-9f791c5154a2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

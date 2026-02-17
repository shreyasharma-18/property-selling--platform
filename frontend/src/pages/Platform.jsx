import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/common/Footer'

export default function Platform() {
  const features = [
    {
      title: 'Scan Bills',
      desc: 'Snap receipts, utilities or invoices — our OCR extracts payment data instantly.'
    },
    {
      title: 'Earn Credits',
      desc: 'Every qualifying payment earns you real-estate credits that build equity.'
    },
    {
      title: 'Browse Properties',
      desc: 'Discover curated investment properties from verified builders.'
    },
    {
      title: 'Save & Compare',
      desc: 'Add listings to your wishlist and compare performance metrics side-by-side.'
    },
    {
      title: 'Connect With Builders',
      desc: 'Message and negotiate directly with builders and partners on the platform.'
    },
    {
      title: 'Track Investments',
      desc: 'Monitor returns, payouts, and progress from your dashboard.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Platform Overview</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">How First-Buy works — step by step</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white dark:bg-card-dark rounded-2xl p-6 border border-border-light dark:border-border-dark">
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold mb-4">{i + 1}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/register/user" className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold">Get Started</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}

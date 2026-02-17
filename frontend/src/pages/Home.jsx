import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/common/PropertyCard'
import Button from '../components/common/Button'
import Footer from '../components/common/Footer'

const Home = () => {
  const { isAuthenticated } = useAuth()

  const featuredProperties = [
    {
      _id: '1',
      name: 'The Azure Lofts',
      description: 'Smart urban apartments with high appreciation potential in the heart of Texas.',
      location: { city: 'Austin', state: 'TX' },
      images: [{ url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500' }],
      yield: { current: 8.4 },
      pricing: { stakePrice: 5000 },
      investmentProgress: { percentage: 74 }
    },
    {
      _id: '2',
      name: 'Eco-Heights Villa',
      description: 'Net-zero luxury estates nestled in the mountain ridge with panoramic views.',
      location: { city: 'Denver', state: 'CO' },
      images: [{ url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500' }],
      yield: { current: 6.2 },
      pricing: { stakePrice: 8200 },
      investmentProgress: { percentage: 35 }
    },
    {
      _id: '3',
      name: 'Pacific Coast Sands',
      description: 'Premium vacation rental equity with quarterly dividends and owner access.',
      location: { city: 'Miami', state: 'FL' },
      images: [{ url: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=500' }],
      yield: { current: 7.8 },
      pricing: { stakePrice: 12500 },
      investmentProgress: { percentage: 100 }
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 min-h-[520px] flex items-center border border-border-light dark:border-slate-800 shadow-2xl">
          <div className="absolute inset-0 opacity-80">
            <img
              className="w-full h-full object-cover rounded-3xl"
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&auto=format&fit=crop&q=80"
              alt="Modern home"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/70 dark:from-transparent dark:via-slate-900/60 to-transparent rounded-3xl"></div>
          </div>

          <div className="relative z-20 px-8 md:px-16 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/5 dark:bg-transparent px-4 py-1.5 rounded-full w-fit mx-auto mb-6">
              <span className="text-slate-900 dark:text-white text-xs font-semibold tracking-wide uppercase">
                Real Estate Rewards Platform
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white">
              Turn Bills into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
                Property Ownership.
              </span>
            </h1>

            <p className="mt-4 text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
              Scan your utilities, rent, and subscriptions. Earn real estate credits with every payment and build your portfolio automatically.
            </p>

            <div className="flex justify-center gap-4 mt-8">
              <Link to={isAuthenticated ? '/dashboard' : '/register/user'}>
                <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                  Start Earning Now
                </Button>
              </Link>

              <Link to="/properties">
                <Button variant="outline" size="lg">View Properties</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              Featured Properties
            </h2>
            <p className="text-slate-700 dark:text-slate-400 text-lg mt-2">
              Premium real estate ready for investment
            </p>
          </div>

          <Link
            to="/properties"
            className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
          >
            View All
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map(property => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Three simple steps to start building your real estate portfolio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white dark:bg-white/5 rounded-2xl border border-border-light dark:border-slate-800">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-6">
              <span className="material-symbols-outlined text-3xl">document_scanner</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Scan Bills</h3>
            <p className="text-slate-700 dark:text-slate-300">Upload your monthly utility and rent bills to our secure platform.</p>
          </div>

          <div className="text-center p-8 bg-white dark:bg-white/5 rounded-2xl border border-border-light dark:border-slate-800">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-6">
              <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Earn Credits</h3>
            <p className="text-slate-700 dark:text-slate-300">Accumulate property credits with every payment you already make.</p>
          </div>

          <div className="text-center p-8 bg-white dark:bg-white/5 rounded-2xl border border-border-light dark:border-slate-800">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-6">
              <span className="material-symbols-outlined text-3xl">home_work</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Own Property</h3>
            <p className="text-slate-700 dark:text-slate-300">Redeem your credits for real estate equity in curated properties.</p>
          </div>
        </div>
      </section>

      {/* Credits bar + CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gradient-to-r dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-border-light dark:border-slate-800">
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Your Property Credits</div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">12,450 <span className="text-sm text-slate-500 dark:text-slate-400">AVAILABLE</span></div>
          </div>
          <div className="flex items-center gap-4">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">Scan New Bill</Button>
            <Button variant="ghost">Transaction History</Button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-500 text-white p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start your real estate journey?</h2>
          <p className="text-slate-100 max-w-2xl mx-auto mb-8">Join 50,000+ users who are turning their monthly expenses into high-value property assets.</p>
          <Button size="lg" className="bg-white text-indigo-600 font-bold">Create Free Account</Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home

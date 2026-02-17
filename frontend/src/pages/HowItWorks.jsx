import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Footer from '../components/common/Footer'

function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: 'explore',
      title: 'Scan Your Bills',
      description: 'Link your utilities, rent, insurance, and subscriptions to earn rewards.'
    },
    {
      number: 2,
      icon: 'card_wallet',
      title: 'Earn Credits',
      description: 'Every payment automatically earns you real estate investment credits.'
    },
    {
      number: 3,
      icon: 'home_work',
      title: 'Browse Properties',
      description: 'Explore investment properties curated by verified builders nationwide.'
    },
    {
      number: 4,
      icon: 'favorite',
      title: 'Add to Wishlist',
      description: 'Save properties you love and track their performance metrics.'
    },
    {
      number: 5,
      icon: 'handshake',
      title: 'Connect with Builders',
      description: 'Message builders directly to get more details and negotiate terms.'
    },
    {
      number: 6,
      icon: 'trending_up',
      title: 'Track Your Investments',
      description: 'Monitor your portfolio, view returns, and manage your real estate credits.'
    }
  ]

  return (
    <>
      <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
        
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full w-fit mx-auto mb-4">
              <span className="text-primary font-bold tracking-wider uppercase text-xs">
                How It Works
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Build Your Real Estate Portfolio
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Transform your everyday bills into property investments. It's simple, secure, and rewarding.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                
                <div className="relative bg-white dark:bg-card-dark p-8 rounded-2xl border border-border-light dark:border-border-dark hover:border-primary/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-purple-600 text-white rounded-xl flex items-center justify-center mb-6 font-bold text-2xl">
                    <span className="material-symbols-outlined text-2xl">
                      {step.icon}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                  
                  <div className="absolute top-6 right-6 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                    {step.number}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Features Section */}
          <div className="bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark p-12 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
              Why Choose First-Buy?
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="text-primary text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">Zero Hassle</h3>
                  <p className="text-slate-600 dark:text-slate-400">Automatic bill scanning and credit accumulation</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="text-primary text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">Verified Builders</h3>
                  <p className="text-slate-600 dark:text-slate-400">Only certified and trusted real estate partners</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="text-primary text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">Transparent Pricing</h3>
                  <p className="text-slate-600 dark:text-slate-400">No hidden fees or surprise charges</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="text-primary text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">Real Returns</h3>
                  <p className="text-slate-600 dark:text-slate-400">Track your investments and actual yields</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-purple-600 p-12 md:p-16 text-center">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Investing?
              </h2>
              <p className="text-primary-light mb-8 text-lg max-w-xl mx-auto">
                Join thousands of people building their real estate portfolio with First-Buy today.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/register/user">
                  <Button size="lg" variant="secondary">
                    Get Started Now
                  </Button>
                </Link>
                
                <Link to="/properties">
                  <Button size="lg">
                    Browse Properties
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default HowItWorks

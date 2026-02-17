import { Link } from 'react-router-dom'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Button from '../../components/common/Button'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Scan Bills',
      description: 'Upload your monthly utility, grocery, or rent bills to our secure platform. Our AI-powered system instantly verifies your receipts.',
      icon: 'document_scanner'
    },
    {
      number: '02',
      title: 'Earn Credits',
      description: 'Watch your loyalty points convert into property credits. The more bills you scan, the more credits you accumulate.',
      icon: 'account_balance_wallet'
    },
    {
      number: '03',
      title: 'Browse Properties',
      description: 'Explore our curated selection of premium real estate assets. From urban lofts to eco-villas, find properties that match your goals.',
      icon: 'storefront'
    },
    {
      number: '04',
      title: 'Own Fractionally',
      description: 'Stake your accumulated credits to gain fractional ownership. Benefit from long-term capital growth and rental yields.',
      icon: 'pie_chart'
    }
  ]

  const benefits = [
    {
      title: 'Start with as little as $100',
      description: 'You don\'t need millions to invest in real estate. Start with any amount and grow your portfolio over time.',
      icon: 'savings'
    },
    {
      title: 'Earn while you spend',
      description: 'Turn your everyday bills into investment capital. Every receipt scanned brings you closer to property ownership.',
      icon: 'receipt_long'
    },
    {
      title: 'Diversified portfolio',
      description: 'Spread your investment across multiple properties to minimize risk and maximize returns.',
      icon: 'account_tree'
    },
    {
      title: 'Fully managed properties',
      description: 'We handle property management, tenant relations, and maintenance. You just collect the returns.',
      icon: 'real_estate_agent'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <Header />
      
      <main>
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Your Journey to Home Ownership
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-10">
            We've revolutionized real estate investment by bridging the gap between your everyday spending and premium property assets.
          </p>
          <Link to="/register">
            <Button size="lg" icon="arrow_forward">Get Started Now</Button>
          </Link>
        </section>

        {/* Steps */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-primary/20 to-primary/10 -translate-y-1/2 z-0"></div>
                )}
                <div className="relative z-10 bg-white dark:bg-card-dark rounded-3xl p-8 border border-border-light dark:border-border-dark hover:border-primary/50 transition-all">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                    {step.number}
                  </div>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                    <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose First-Buy?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              We're making real estate investment accessible, affordable, and automated
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-6 p-6 bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">{benefit.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="gradient-button rounded-3xl p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
              Ready to start your portfolio?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto relative z-10">
              Join thousands of investors building real wealth through their monthly expenses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link to="/register/user">
                <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-slate-100">
                  Create User Account
                </Button>
              </Link>
              <Link to="/register/builder">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Create Builder Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HowItWorks
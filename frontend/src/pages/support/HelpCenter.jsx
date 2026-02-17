import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Button from '../../components/common/Button'

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFaq, setActiveFaq] = useState(1)

  const categories = [
    {
      name: 'Getting Started',
      icon: 'rocket_launch',
      description: 'Onboarding and account setup for new investors',
      articles: 12
    },
    {
      name: 'Scanning Bills',
      icon: 'document_scanner',
      description: 'How to earn property credits from your utility bills',
      articles: 8
    },
    {
      name: 'Redeeming Credits',
      icon: 'payments',
      description: 'Converting points into fractional property equity',
      articles: 6
    },
    {
      name: 'Builder Guide',
      icon: 'architecture',
      description: 'Understanding the investment and build pipeline',
      articles: 15
    },
    {
      name: 'Security',
      icon: 'shield_person',
      description: 'Data protection, 2FA, and your safety measures',
      articles: 5
    }
  ]

  const faqs = [
    {
      id: 1,
      question: 'How long does it take for credits to appear after scanning?',
      answer: 'Typically, credits are verified and added to your dashboard within 24-48 hours. During high-volume periods, it may take up to 3 business days for the verification team to confirm the bill authenticity.'
    },
    {
      id: 2,
      question: 'Which bills are eligible for scanning?',
      answer: 'We currently accept most residential utility bills including electricity, water, gas, internet/broadband, and mobile phone contracts. The bill must be in your name and from the last 3 billing cycles.'
    },
    {
      id: 3,
      question: 'Can I withdraw my credits as cash?',
      answer: 'Credits are specifically designed to be converted into property equity within the First-Buy ecosystem. They are not redeemable for direct cash withdrawal but represent a tangible share in our property portfolio.'
    },
    {
      id: 4,
      question: 'Is my personal data safe when I upload bills?',
      answer: 'Yes, we use bank-level 256-bit encryption. All sensitive information (like payment details or account numbers) is automatically redacted during the scanning process and is never stored on our servers.'
    },
    {
      id: 5,
      question: 'What happens if my bill is rejected?',
      answer: 'If a bill is rejected, you\'ll receive a notification with the reason. Common reasons include blurry images, expired bills, or bills not in your name. You can resubmit a clearer image or contact support for assistance.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Search */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            How can we help you?
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg mb-8">
            Search our knowledge base or browse categories below
          </p>
          
          <div className="relative max-w-2xl mx-auto">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for articles, guides, and more..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-card-dark focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Browse by Category</h2>
            <Link to="/help/categories" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View all
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/help/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark hover:border-primary/50 transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">{category.icon}</span>
                </div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-500 mb-3">{category.description}</p>
                <p className="text-xs text-primary">{category.articles} articles</p>
              </Link>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-slate-500">Everything you need to know about the platform</p>
          </div>

          <div className="space-y-4">
            {faqs.map(faq => (
              <div
                key={faq.id}
                className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined text-slate-400">
                    {activeFaq === faq.id ? 'remove' : 'add'}
                  </span>
                </button>
                
                {activeFaq === faq.id && (
                  <div className="px-6 pb-4 text-slate-500 dark:text-slate-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="gradient-button rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
            Still need help?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto relative z-10">
            Our support team is available 24/7 to help you with any questions regarding your investments or the platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Button variant="secondary" className="bg-white text-primary hover:bg-slate-100" icon="chat">
              Live Chat
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10" icon="mail">
              Email Support
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default HelpCenter
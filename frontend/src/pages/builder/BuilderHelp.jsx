import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'

const BuilderHelp = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFaq, setActiveFaq] = useState(null)

  const categories = [
    {
      name: 'Listing Management',
      icon: 'inventory_2',
      description: 'Learn how to upload, edit, and optimize your property listings',
      articles: 12
    },
    {
      name: 'Understanding Rewards',
      icon: 'redeem',
      description: 'Maximize your platform benefits through our builder reward program',
      articles: 8
    },
    {
      name: 'Financial Statements',
      icon: 'account_balance',
      description: 'Access tax documents, transaction histories, and revenue breakdowns',
      articles: 6
    },
    {
      name: 'Team Access',
      icon: 'groups',
      description: 'Control organizational access and manage team permissions',
      articles: 5
    }
  ]

  const faqs = [
    {
      id: 1,
      question: 'How do I create a new property listing?',
      answer: 'Navigate to the "Create Listing" page from your dashboard. Fill in all required property details including name, description, location, specifications, and pricing. You can upload up to 10 images and select amenities. Once complete, submit for review.'
    },
    {
      id: 2,
      question: 'How long does listing approval take?',
      answer: 'Listing reviews typically take 24-48 hours. You will receive a notification once your listing is approved or if any changes are needed. Approved listings will immediately appear in the marketplace.'
    },
    {
      id: 3,
      question: 'How do payouts work?',
      answer: 'Payouts are processed monthly on the 1st for all investments made in the previous month. Funds are transferred to your linked bank account. You can view payout history in the Financial Statements section.'
    },
    {
      id: 4,
      question: 'Can I add team members to manage my listings?',
      answer: 'Yes, you can add team members from the Settings page. Assign roles (Admin, Manager, Viewer) to control access levels. Team members will receive email invitations to join.'
    },
    {
      id: 5,
      question: 'How is the trust score calculated?',
      answer: 'Your trust score is based on multiple factors including verification status, response time to inquiries, successful investments, and builder history. Maintaining a high trust score increases visibility.'
    }
  ]

  const articles = [
    {
      title: 'Guide: First-time listing on First-Buy Platform',
      category: 'Listing Management',
      date: '2 days ago',
      readTime: '5 min read'
    },
    {
      title: 'Understanding Property Credit distribution cycles',
      category: 'Financial Statements',
      date: '1 week ago',
      readTime: '8 min read'
    },
    {
      title: 'Compliance and Legal Requirements for International Builders',
      category: 'Understanding Rewards',
      date: '3 weeks ago',
      readTime: '12 min read'
    },
    {
      title: 'Maximizing Your Builder Rewards Program',
      category: 'Understanding Rewards',
      date: '1 month ago',
      readTime: '6 min read'
    },
    {
      title: 'Setting Up Team Permissions and Access Control',
      category: 'Team Access',
      date: '1 month ago',
      readTime: '4 min read'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Help Center</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          How can we help you with your builder account?
        </p>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8 text-center">
        <h2 className="text-xl font-bold mb-6">How can we help you?</h2>
        <div className="relative max-w-2xl mx-auto">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for guides, documentation, or FAQs..."
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none"
          />
        </div>
        <div className="flex items-center justify-center gap-4 mt-4 text-sm text-slate-500">
          <span>Popular:</span>
          <button className="text-primary hover:underline">Adding a listing</button>
          <button className="text-primary hover:underline">Payout schedules</button>
          <button className="text-primary hover:underline">Team permissions</button>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-xl font-bold mb-6">Support Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/builder/help/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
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

      {/* Featured Articles */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Featured Articles</h2>
          <Link to="/builder/help/articles" className="text-primary text-sm font-bold hover:underline">
            View All Documentation
          </Link>
        </div>

        <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark divide-y divide-border-light dark:divide-border-dark">
          {articles.map((article, index) => (
            <Link
              key={index}
              to={`/builder/help/article/${index}`}
              className="flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-slate-400">article</span>
                <div>
                  <p className="font-bold group-hover:text-primary transition-colors">{article.title}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {article.category} • Updated {article.date} • {article.readTime}
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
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

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-3xl p-8 text-center border border-primary/20">
        <h2 className="text-xl font-bold mb-2">Still need assistance?</h2>
        <p className="text-slate-500 mb-6 max-w-xl mx-auto">
          Our specialized builder support team is available 24/7 to help you with platform integration, financial queries, or property management.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button icon="forum">Live Chat Support</Button>
          <Button variant="secondary" icon="mail">Email Support</Button>
        </div>
      </div>
    </div>
  )
}

export default BuilderHelp
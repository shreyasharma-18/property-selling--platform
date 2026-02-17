import { useState } from 'react'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Button from '../../components/common/Button'
import { formatDate } from '../../utils/helpers'

const Reviews = () => {
  const [filter, setFilter] = useState('all')

  const reviews = [
    {
      id: 1,
      user: {
        name: 'Sarah Jenkins',
        avatar: 'https://i.pravatar.cc/150?img=1',
        verified: true
      },
      rating: 5,
      date: '2024-10-12',
      content: "I've been using First-Buy for 6 months now. Scanning my grocery and utility bills has already netted me $1,200 in property credit. This is a game changer for first-time buyers!",
      helpful: 24,
      property: 'The Azure Lofts'
    },
    {
      id: 2,
      user: {
        name: 'David Rivera',
        avatar: 'https://i.pravatar.cc/150?img=2',
        verified: true
      },
      rating: 5,
      date: '2024-10-08',
      content: "The OCR technology is incredibly fast. I just snap a photo of my dinner receipt and the points are in my wallet within seconds. Can't wait to redeem these on my first condo!",
      helpful: 18,
      property: 'Eco-Heights Villa'
    },
    {
      id: 3,
      user: {
        name: 'Michael Kim',
        avatar: 'https://i.pravatar.cc/150?img=3',
        verified: true
      },
      rating: 4,
      date: '2024-10-05',
      content: "Great app overall. I wish there were more retail partners, but the current selection is good. The property listings are high quality and the search filters are top-notch.",
      helpful: 9,
      property: 'Pacific Coast Sands'
    },
    {
      id: 4,
      user: {
        name: 'Emily Chen',
        avatar: 'https://i.pravatar.cc/150?img=4',
        verified: true
      },
      rating: 5,
      date: '2024-10-01',
      content: "Finally a platform that makes real estate investing accessible! I've already recommended First-Buy to all my friends. The dashboard is intuitive and the rewards add up quickly.",
      helpful: 32,
      property: 'Urban Sky Tower'
    }
  ]

  const stats = {
    average: 4.8,
    total: 12482,
    distribution: {
      5: 82,
      4: 12,
      3: 4,
      2: 1,
      1: 1
    }
  }

  const filteredReviews = filter === 'all' 
    ? reviews 
    : reviews.filter(r => r.rating === parseInt(filter))

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Reviews & Trust Center
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Real stories from homeowners who turned their daily bills into their dream property
          </p>
        </div>

        {/* Rating Summary */}
        <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:border-r border-border-light dark:border-border-dark">
              <p className="text-slate-500 mb-2">Overall Rating</p>
              <div className="text-5xl font-bold mb-2">{stats.average}</div>
              <div className="flex justify-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined filled">
                    {i < Math.floor(stats.average) ? 'star' : i < stats.average ? 'star_half' : 'star'}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-400">Based on {stats.total.toLocaleString()} verified reviews</p>
            </div>

            <div className="space-y-2">
              {[5,4,3,2,1].map(rating => (
                <div key={rating} className="flex items-center gap-4">
                  <span className="text-sm w-4 font-medium">{rating}</span>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary" 
                      style={{ width: `${stats.distribution[rating]}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-400 w-10">{stats.distribution[rating]}%</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-lg font-semibold mb-4">Share your experience</p>
              <Button fullWidth>Write a Review</Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All Reviews
            </button>
            {[5,4,3,2,1].map(rating => (
              <button
                key={rating}
                onClick={() => setFilter(rating.toString())}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === rating.toString() 
                    ? 'bg-primary text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {rating} Star
              </button>
            ))}
          </div>

          <select className="bg-transparent border border-border-light dark:border-border-dark rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
            <option>Most Recent</option>
            <option>Highest Rated</option>
            <option>Most Helpful</option>
          </select>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map(review => (
            <div
              key={review.id}
              className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark hover:border-primary/50 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={review.user.avatar}
                    alt={review.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-sm">{review.user.name}</h4>
                    {review.user.verified && (
                      <div className="flex items-center gap-1 text-xs text-emerald-500">
                        <span className="material-symbols-outlined text-xs">verified</span>
                        Verified Purchase
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm filled">
                      {i < review.rating ? 'star' : 'star'}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                {review.content}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-border-dark">
                <span className="text-xs text-slate-400">
                  {formatDate(review.date)} • {review.property}
                </span>
                <button className="flex items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-sm">thumb_up</span>
                  <span className="text-xs font-medium">{review.helpful}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center gap-2">
          <button className="w-10 h-10 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-30" disabled>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-primary text-white font-bold">1</button>
          <button className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">2</button>
          <button className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">3</button>
          <span className="w-10 h-10 flex items-center justify-center">...</span>
          <button className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">12</button>
          <button className="w-10 h-10 rounded-full border border-border-light dark:border-border-dark flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Reviews
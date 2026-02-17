import React, { useState } from 'react'
import Footer from '../components/common/Footer'

function Reviews() {
  const [filterType, setFilterType] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('recent')

  const allReviews = [
    {
      _id: '1',
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      rating: 5,
      verified: true,
      hasPhoto: true,
      text: 'I\'ve been using First-Buy for 6 months now. Scanning my grocery and utility bills has already netted me $1,200 in property credit. This is a game changer for first-time buyers!',
      property: 'The Azure Lofts',
      date: 'October 12, 2024',
      likes: 24
    },
    {
      _id: '2',
      name: 'David Rivera',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      verified: true,
      hasPhoto: true,
      text: 'The OCR technology is incredibly fast. I just snap a photo of my dinner receipt and the points are in my wallet within seconds. Can\'t wait to redeem these on my first condo!',
      property: 'Eco-Heights Villa',
      date: 'October 08, 2024',
      likes: 18
    },
    {
      _id: '3',
      name: 'Michael Kim',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 4,
      verified: true,
      hasPhoto: true,
      text: 'Great app overall. I wish there were more retail partners, but the current selection is good. The property listings are high quality and the search filters are top-notch.',
      property: 'Pacific Coast Sands',
      date: 'October 05, 2024',
      likes: 8
    },
    {
      _id: '4',
      name: 'Jessica Martinez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 5,
      verified: true,
      hasPhoto: false,
      text: 'Finally a platform that rewards your everyday spending! The builder network is impressive and the customer service team has been very helpful.',
      property: 'Urban Heights Complex',
      date: 'September 28, 2024',
      likes: 42
    },
    {
      _id: '5',
      name: 'Robert Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      verified: false,
      hasPhoto: true,
      text: 'Solid platform with great potential. The rewards accumulate quickly and I\'m already seeing my portfolio grow.',
      property: 'Riverside Towers',
      date: 'September 22, 2024',
      likes: 15
    },
    {
      _id: '6',
      name: 'Amanda Foster',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      rating: 4,
      verified: true,
      hasPhoto: true,
      text: 'Love the concept and execution. The rewards accumulate quickly. Just wish the mobile app had a few more features for portfolio tracking.',
      property: 'The Azure Lofts',
      date: 'September 15, 2024',
      likes: 11
    },
    {
      _id: '7',
      name: 'James Wilson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 5,
      verified: true,
      hasPhoto: false,
      text: 'Excellent platform for first-time real estate investors. The transparency is refreshing.',
      property: 'Metropolitan Heights',
      date: 'September 10, 2024',
      likes: 22
    },
    {
      _id: '8',
      name: 'Olivia Brown',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 5,
      verified: true,
      hasPhoto: true,
      text: 'Fantastic service and amazing community. Already recommended to 5 friends!',
      property: 'Skyline Residences',
      date: 'September 05, 2024',
      likes: 34
    },
    {
      _id: '9',
      name: 'Christopher Lee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 4,
      verified: true,
      hasPhoto: false,
      text: 'Good app, would love to see more payment partners in my region.',
      property: 'Coastal Plaza',
      date: 'August 28, 2024',
      likes: 9
    }
  ]

  const ratingStats = {
    average: 4.8,
    total: 12482,
    distribution: [
      { stars: 5, percentage: 82, count: 10235 },
      { stars: 4, percentage: 13, count: 1622 },
      { stars: 3, percentage: 4, count: 499 },
      { stars: 2, percentage: 1, count: 125 },
      { stars: 1, percentage: 1, count: 125 }
    ]
  }

  const itemsPerPage = 3
  
  let filteredReviews = allReviews
  if (filterType === 'photos') {
    filteredReviews = allReviews.filter(r => r.hasPhoto === true)
  } else if (filterType === 'verified') {
    filteredReviews = allReviews.filter(r => r.verified === true)
  }

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.date) - new Date(a.date)
    if (sortBy === 'helpful') return b.likes - a.likes
    return 0
  })

  const totalPages = Math.ceil(sortedReviews.length / itemsPerPage)
  const paginatedReviews = sortedReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  const getPaginationButtons = () => {
    const buttons = []
    const maxButtons = 5
    let startPage = Math.max(1, currentPage - 2)
    let endPage = Math.min(totalPages, startPage + maxButtons - 1)
    
    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1)
    }

    if (startPage > 1) {
      buttons.push(1)
      if (startPage > 2) buttons.push('...')
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(i)
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) buttons.push('...')
      buttons.push(totalPages)
    }

    return buttons
  }

  return (
    <>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Reviews & Trust Center
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Real stories from homeowners who turned their daily bills into their dream property.
            </p>
          </div>

          {/* Rating Summary Box */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-12">
            <div className="grid md:grid-cols-3 gap-12">
              {/* Left Side - Overall Rating */}
              <div className="flex flex-col items-center justify-center md:border-r md:border-slate-200 dark:md:border-slate-700 md:pr-8">
                <div className="text-6xl font-bold text-slate-900 dark:text-white mb-3">
                  {ratingStats.average}
                </div>
                <div className="flex gap-0.5 mb-4 text-2xl">
                  {renderStars(Math.round(ratingStats.average)).split('').map((star, i) => (
                    <span key={i} className="text-amber-400">
                      {star}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Based on {ratingStats.total.toLocaleString()} verified reviews
                </p>
              </div>

              {/* Middle - Rating Distribution */}
              <div className="space-y-3 md:border-r md:border-slate-200 dark:md:border-slate-700 md:pr-8">
                {ratingStats.distribution.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-6">{stat.stars}</span>
                    <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 transition-all"
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-slate-600 dark:text-slate-400 w-10 text-right">{stat.percentage}%</span>
                  </div>
                ))}
              </div>

              {/* Right - Share Experience */}
              <div className="flex flex-col justify-center items-center md:items-start">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  Share your experience
                </h3>
                <button className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition">
                  Write a Review
                </button>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => {
                  setFilterType('all')
                  setCurrentPage(1)
                }}
                className={`px-6 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                  filterType === 'all'
                    ? 'bg-blue-600 text-white border border-blue-600'
                    : 'bg-white dark:bg-transparent text-slate-900 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:text-white'
                }`}
              >
                All Reviews
              </button>
              <button
                onClick={() => {
                  setFilterType('photos')
                  setCurrentPage(1)
                }}
                className={`px-6 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                  filterType === 'photos'
                    ? 'bg-blue-600 text-white border border-blue-600'
                    : 'bg-white dark:bg-transparent text-slate-900 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:text-white'
                }`}
              >
                With Photos
              </button>
              <button
                onClick={() => {
                  setFilterType('verified')
                  setCurrentPage(1)
                }}
                className={`px-6 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                  filterType === 'verified'
                    ? 'bg-blue-600 text-white border border-blue-600'
                    : 'bg-white dark:bg-transparent text-slate-900 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:text-white'
                }`}
              >
                Verified Users
              </button>
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-medium appearance-none pr-10 cursor-pointer hover:border-blue-500 dark:hover:border-blue-500 transition"
              >
                <option value="recent">Most Recent</option>
                <option value="helpful">Most Helpful</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600 dark:text-slate-400">
                ▼
              </span>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {paginatedReviews.map((review) => (
              <div
                key={review._id}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-blue-500/20 transition"
              >
                {/* Header with Avatar and Stars */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-3">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">
                        {review.name}
                      </p>
                      {review.verified && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          ✓ Verified Purchase
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-amber-400 text-sm">
                    {renderStars(review.rating).split('').map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm leading-relaxed">
                  "{review.text}"
                </p>

                {/* Footer with Property and Likes */}
                <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                  <p className="text-xs text-slate-600 dark:text-slate-500 mb-3">
                    {review.date} • {review.property}
                  </p>
                  <button className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center gap-2 text-sm font-medium">
                    👍 {review.likes} Helpful
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mb-12">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-blue-500 dark:hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>

              {getPaginationButtons().map((page, idx) => (
                <button
                  key={idx}
                  onClick={() => typeof page === 'number' && setCurrentPage(page)}
                  disabled={page === '...'}
                  className={`w-10 h-10 rounded-lg font-semibold transition ${
                    page === currentPage
                      ? 'bg-blue-600 text-white'
                      : page === '...'
                      ? 'text-slate-600 dark:text-slate-400 cursor-default'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-blue-500 dark:hover:border-blue-500'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-blue-500 dark:hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          )}
        </section>
      </div>

      <Footer />
    </>
  )
}

export default Reviews

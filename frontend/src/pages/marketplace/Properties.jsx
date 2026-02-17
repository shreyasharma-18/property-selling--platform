import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { propertyService } from '../../services/propertyService'
import PropertyCard from '../../components/common/PropertyCard'
import Button from '../../components/common/Button'
import Footer from '../../components/common/Footer'
import { PROPERTY_TYPES } from '../../utils/constants'
import toast from 'react-hot-toast'

const Properties = () => {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    sort: '-createdAt'
  })

  useEffect(() => {
    loadProperties()
  }, [filters])

  const loadProperties = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.location) params.location = filters.location
      if (filters.propertyType) params.propertyType = filters.propertyType
      if (filters.minPrice) params.minPrice = filters.minPrice
      if (filters.maxPrice) params.maxPrice = filters.maxPrice
      if (filters.sort) params.sort = filters.sort

      const { data } = await propertyService.getAllProperties(params)
      setProperties(data.properties || [])
    } catch (error) {
      toast.error('Failed to load properties')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    })
  }

  const handleReset = () => {
    setFilters({
      location: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      sort: '-createdAt'
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Investment Marketplace
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Browse premium real-estate assets curated for long-term growth
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="City, State"
                className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Property Type
              </label>
              <select
                name="propertyType"
                value={filters.propertyType}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              >
                <option value="">All Types</option>
                {Object.values(PROPERTY_TYPES).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Min Price
              </label>
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                placeholder="0"
                className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Max Price
              </label>
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                placeholder="100000"
                className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Sort By
              </label>
              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              >
                <option value="-createdAt">Newest</option>
                <option value="pricing.stakePrice">Price: Low to High</option>
                <option value="-pricing.stakePrice">Price: High to Low</option>
                <option value="-yield.current">Highest Yield</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              Reset Filters
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map(property => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-card-dark rounded-3xl border border-border-light dark:border-border-dark">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">
              search_off
            </span>
            <h3 className="text-xl font-bold mb-2">No properties found</h3>
            <p className="text-slate-500">Try adjusting your filters</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Properties
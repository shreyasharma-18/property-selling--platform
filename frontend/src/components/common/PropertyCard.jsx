import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { formatNumber } from '../../utils/helpers'

const PropertyCard = ({ property }) => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="group bg-white dark:bg-card-dark rounded-3xl overflow-hidden border border-border-light dark:border-border-dark hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images?.[0]?.url || 'https://via.placeholder.com/400x300'}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1.5 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold rounded-lg">
            {property.yield?.current}% Yield
          </span>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">
          <span className="material-symbols-outlined text-sm text-primary">location_on</span>
          {property.location?.city}, {property.location?.state}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {property.name}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
          {property.description}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-border-light dark:border-border-dark">
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Stake Price</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {formatNumber(property.pricing?.stakePrice)}{' '}
              <span className="text-xs text-primary">CREDITS</span>
            </p>
          </div>
          <Link
            to={`/properties/${property._id}`}
            className="gradient-button px-4 py-2 rounded-xl text-sm font-bold"
          >
            View Details
          </Link>
        </div>

        {isAuthenticated && property.investmentProgress && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-500">Investment Progress</span>
              <span className="font-bold text-primary">
                {property.investmentProgress.percentage?.toFixed(0)}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${property.investmentProgress.percentage || 0}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PropertyCard
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { userService } from '../../services/userService'
import StatCard from '../../components/common/StatCard'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import { formatDate, formatNumber } from '../../utils/helpers'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [recentBills, setRecentBills] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const { data } = await userService.getUserStats()
      setStats(data.stats)
      setRecentBills(data.recentBills)
      setRecentTransactions(data.recentTransactions)
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const billColumns = [
    {
      header: 'Merchant',
      accessor: 'merchant',
      render: (merchant) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">receipt</span>
          </div>
          <div>
            <p className="font-medium">{merchant.name}</p>
            <p className="text-xs text-slate-500">{merchant.category}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Date',
      accessor: 'date',
      render: (date) => formatDate(date)
    },
    {
      header: 'Amount',
      accessor: 'amount',
      render: (amount) => `$${amount.toFixed(2)}`
    },
    {
      header: 'Points',
      accessor: 'pointsEarned',
      render: (points) => (
        <span className="font-bold text-primary">{formatNumber(points)}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (status) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
          status === 'verified' ? 'bg-emerald-500/10 text-emerald-500' :
          status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
          'bg-red-500/10 text-red-500'
        }`}>
          {status}
        </span>
      )
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Track your property credits and investment growth
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Credits"
          value={formatNumber(user?.credits || 0)}
          icon="account_balance_wallet"
          trend="up"
          trendValue="12.4%"
          color="primary"
        />
        <StatCard
          title="Reward Points"
          value={formatNumber(user?.rewardPoints || 0)}
          icon="stars"
          color="purple"
        />
        <StatCard
          title="Bills Scanned"
          value={formatNumber(stats?.billsScanned || 0)}
          icon="receipt_long"
          color="amber"
        />
        <StatCard
          title="Properties Viewed"
          value={formatNumber(user?.propertiesViewed || 0)}
          icon="visibility"
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Recent Bills</h2>
              <Link to="/dashboard/bills" className="text-primary text-sm font-bold hover:underline">
                View All
              </Link>
            </div>

            {recentBills.length > 0 ? (
              <Table
                columns={billColumns}
                data={recentBills}
                onRowClick={(bill) => console.log('View bill:', bill)}
              />
            ) : (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">
                  receipt_long
                </span>
                <p className="text-slate-500">No bills scanned yet</p>
                <Link to="/dashboard/scan" className="inline-block mt-4">
                  <Button size="sm" icon="add_a_photo">Scan Your First Bill</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="bg-gradient-to-br from-primary to-purple-600 p-6 rounded-2xl text-white mb-6">
            <h3 className="text-lg font-bold mb-2">Scan New Receipt</h3>
            <p className="text-white/80 text-sm mb-4">
              Earn up to 2,000 bonus points on grocery bills this weekend!
            </p>
            <Link to="/dashboard/scan">
              <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-slate-100">
                Open Scanner
              </Button>
            </Link>
          </div>

          <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/dashboard/scan"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">add_a_photo</span>
                </div>
                <div>
                  <p className="font-medium">Scan Bill</p>
                  <p className="text-xs text-slate-500">Earn credits instantly</p>
                </div>
              </Link>

              <Link
                to="/properties"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <div>
                  <p className="font-medium">Browse Properties</p>
                  <p className="text-xs text-slate-500">Find your next investment</p>
                </div>
              </Link>

              <Link
                to="/dashboard/wishlist"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">favorite</span>
                </div>
                <div>
                  <p className="font-medium">View Wishlist</p>
                  <p className="text-xs text-slate-500">Track saved properties</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
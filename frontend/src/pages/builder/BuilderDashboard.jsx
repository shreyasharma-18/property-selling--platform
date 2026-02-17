import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { builderService } from '../../services/builderService'
import StatCard from '../../components/common/StatCard'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import { formatDate, formatNumber } from '../../utils/helpers'
import toast from 'react-hot-toast'

const BuilderDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [recentTransactions, setRecentTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsRes, transactionsRes] = await Promise.all([
        builderService.getDashboardStats(),
        builderService.getTransactions()
      ])
      setStats(statsRes.data.stats)
      setRecentTransactions(transactionsRes.data.transactions.slice(0, 5))
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const transactionColumns = [
    {
      header: 'Investor',
      accessor: 'user',
      render: (user) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Property',
      accessor: 'property',
      render: (property) => property?.name || 'N/A'
    },
    {
      header: 'Amount',
      accessor: 'amount',
      render: (amount) => (
        <span className="font-bold text-primary">{formatNumber(amount)} CREDITS</span>
      )
    },
    {
      header: 'Date',
      accessor: 'createdAt',
      render: (date) => formatDate(date)
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (status) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
          status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.companyName || 'Builder'}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Manage your development portfolio and investor relations
          </p>
        </div>
        <Link to="/builder/create-listing">
          <Button icon="add_circle">Add New Property</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Listings"
          value={stats?.activeListings || 0}
          icon="home_work"
          color="primary"
        />
        <StatCard
          title="Total Investors"
          value={formatNumber(stats?.totalInvestors || 0)}
          icon="group"
          color="purple"
        />
        <StatCard
          title="Total Credits"
          value={formatNumber(stats?.totalCredits || 0)}
          icon="account_balance_wallet"
          color="emerald"
        />
        <StatCard
          title="Pending Inquiries"
          value={stats?.pendingInquiries || 0}
          icon="mail"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Recent Investment Activity</h2>
              <Link to="/builder/transactions" className="text-primary text-sm font-bold hover:underline">
                View All
              </Link>
            </div>

            {recentTransactions.length > 0 ? (
              <Table
                columns={transactionColumns}
                data={recentTransactions}
                onRowClick={(transaction) => console.log('View transaction:', transaction)}
              />
            ) : (
              <div className="text-center py-12">
                <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">
                  receipt_long
                </span>
                <p className="text-slate-500">No transactions yet</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="bg-gradient-to-br from-primary to-purple-600 p-6 rounded-2xl text-white mb-6">
            <h3 className="text-lg font-bold mb-2">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/builder/create-listing"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span className="material-symbols-outlined">add_circle</span>
                <span className="font-medium">Create New Listing</span>
              </Link>
              <Link
                to="/builder/properties"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span className="material-symbols-outlined">apartment</span>
                <span className="font-medium">Manage Properties</span>
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-6">
            <h3 className="text-lg font-bold mb-4">Builder Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-500">Trust Score</span>
                  <span className="font-bold text-primary">{stats?.trustScore || 98}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${stats?.trustScore || 98}%` }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border-light dark:border-border-dark">
                <p className="text-sm text-slate-500 mb-2">Verification Status</p>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold">
                  Verified Builder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BuilderDashboard
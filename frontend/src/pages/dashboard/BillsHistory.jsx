import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { billService } from '../../services/billService'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import { formatDate, formatNumber, formatTime } from '../../utils/helpers'
import toast from 'react-hot-toast'

const BillsHistory = () => {
  const [bills, setBills] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadBills()
    loadStats()
  }, [])

  const loadBills = async () => {
    try {
      const { data } = await billService.getUserBills()
      setBills(data.bills)
    } catch (error) {
      toast.error('Failed to load bills')
    }
  }

  const loadStats = async () => {
    try {
      const { data } = await billService.getBillStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to load stats')
    } finally {
      setLoading(false)
    }
  }

  const filteredBills = filter === 'all' 
    ? bills 
    : bills.filter(bill => bill.status === filter)

  const columns = [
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
      header: 'Date & Time',
      accessor: 'date',
      render: (date, row) => (
        <div>
          <p className="font-medium">{formatDate(date)}</p>
          <p className="text-xs text-slate-500">{formatTime(date)}</p>
        </div>
      )
    },
    {
      header: 'Amount',
      accessor: 'amount',
      render: (amount) => (
        <p className="font-medium">${amount.toFixed(2)}</p>
      )
    },
    {
      header: 'Points Earned',
      accessor: 'pointsEarned',
      render: (points) => (
        <p className="font-bold text-primary">{formatNumber(points)} pts</p>
      )
    },
    {
      header: 'Credits',
      accessor: 'creditValue',
      render: (credits) => (
        <p className="font-medium">${credits.toFixed(2)}</p>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (status) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
          status === 'verified' ? 'bg-emerald-500/10 text-emerald-500' :
          status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
          status === 'rejected' ? 'bg-red-500/10 text-red-500' :
          'bg-slate-500/10 text-slate-500'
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
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Bills History</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Track all your scanned bills and earned rewards
          </p>
        </div>
        <Link to="/dashboard/scan">
          <Button icon="add_a_photo">Scan New Bill</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark">
          <p className="text-sm text-slate-500 mb-1">Total Bills</p>
          <p className="text-3xl font-bold">{stats?.summary?.find(s => s._id === 'verified')?.count || 0}</p>
        </div>
        <div className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark">
          <p className="text-sm text-slate-500 mb-1">Total Credits Earned</p>
          <p className="text-3xl font-bold text-primary">
            ${stats?.summary?.find(s => s._id === 'verified')?.totalCredits?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark">
          <p className="text-sm text-slate-500 mb-1">Pending Verification</p>
          <p className="text-3xl font-bold text-amber-500">
            {stats?.summary?.find(s => s._id === 'pending')?.count || 0}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <div className="flex gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('verified')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'verified' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Verified
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'pending' 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Pending
            </button>
          </div>
        </div>

        {filteredBills.length > 0 ? (
          <Table columns={columns} data={filteredBills} />
        ) : (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">
              receipt_long
            </span>
            <p className="text-slate-500 text-lg mb-4">No bills found</p>
            <Link to="/dashboard/scan">
              <Button icon="add_a_photo">Scan Your First Bill</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default BillsHistory
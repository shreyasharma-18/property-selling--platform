import { useState, useEffect } from 'react'
import { rewardService } from '../../services/rewardService'
import Table from '../../components/common/Table'
import { formatDate, formatNumber } from '../../utils/helpers'
import toast from 'react-hot-toast'

const CreditHistory = () => {
  const [transactions, setTransactions] = useState([])
  const [summary, setSummary] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCreditHistory()
  }, [])

  const loadCreditHistory = async () => {
    try {
      const { data } = await rewardService.getCreditHistory()
      setTransactions(data.transactions)
      setSummary(data.summary)
    } catch (error) {
      toast.error('Failed to load credit history')
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      header: 'Date',
      accessor: 'createdAt',
      render: (date) => formatDate(date)
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (desc, row) => (
        <div>
          <p className="font-medium">{desc}</p>
          <p className="text-xs text-slate-500">{row.type.replace(/_/g, ' ')}</p>
        </div>
      )
    },
    {
      header: 'Amount',
      accessor: 'amount',
      render: (amount, row) => (
        <span className={`font-bold ${
          amount > 0 ? 'text-emerald-500' : 'text-red-500'
        }`}>
          {amount > 0 ? '+' : ''}{amount.toFixed(2)} CREDITS
        </span>
      )
    },
    {
      header: 'Balance',
      accessor: 'balance',
      render: (balance) => (
        <span className="font-medium">${balance?.after?.toFixed(2)}</span>
      )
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
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Credit History</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Track your property credit earnings and redemptions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {summary.map((item) => (
          <div key={item._id} className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark">
            <p className="text-sm text-slate-500 mb-1 capitalize">{item._id.replace(/_/g, ' ')}</p>
            <p className="text-2xl font-bold text-primary">{formatNumber(item.total)} CREDITS</p>
            <p className="text-xs text-slate-500 mt-2">{item.count} transactions</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <h2 className="text-lg font-bold">Transaction History</h2>
        </div>

        {transactions.length > 0 ? (
          <Table columns={columns} data={transactions} />
        ) : (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">
              account_balance_wallet
            </span>
            <p className="text-slate-500">No transactions yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CreditHistory
const StatCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colors = {
    primary: 'text-primary bg-primary/10',
    emerald: 'text-emerald-500 bg-emerald-500/10',
    amber: 'text-amber-500 bg-amber-500/10',
    purple: 'text-purple-500 bg-purple-500/10',
    blue: 'text-blue-500 bg-blue-500/10',
  }

  return (
    <div className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-border-light dark:border-border-dark">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${colors[color]} flex items-center justify-center`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        {trend && (
          <span className={`text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'} bg-${trend === 'up' ? 'emerald' : 'red'}-500/10 px-2 py-0.5 rounded-full`}>
            {trend === 'up' ? '+' : '-'}{trendValue}
          </span>
        )}
      </div>
      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">
        {title}
      </p>
      <h3 className="text-3xl font-black mt-2 text-slate-900 dark:text-white">{value}</h3>
    </div>
  )
}

export default StatCard
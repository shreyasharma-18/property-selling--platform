import { Outlet } from 'react-router-dom'
import Header from '../common/Header'
import Sidebar from '../common/Sidebar'

const BuilderLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark">
      <Header />
      <div className="flex">
        <Sidebar builder />
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default BuilderLayout
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'
import DashboardPage  from '@/pages/DashboardPage'
import CustomersPage  from '@/pages/CustomersPage'
import MLPage         from '@/pages/MLPage'
import AnalyticsPage  from '@/pages/AnalyticsPage'
import RetentionPage  from '@/pages/RetentionPage'
import UploadPage     from '@/pages/UploadPage'
import ReportsPage    from '@/pages/ReportsPage'
import AdminPage      from '@/pages/AdminPage'
import LandingPage    from '@/pages/LandingPage'
import useAppStore    from '@/store/useAppStore'

const PAGES = {
  dashboard: DashboardPage,
  customers: CustomersPage,
  ml:        MLPage,
  analytics: AnalyticsPage,
  retention: RetentionPage,
  upload:    UploadPage,
  reports:   ReportsPage,
  admin:     AdminPage,
}

export default function App() {
  const { currentPage } = useAppStore()

  if (currentPage === 'landing') return <LandingPage />

  const PageComponent = PAGES[currentPage] || DashboardPage

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <PageComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

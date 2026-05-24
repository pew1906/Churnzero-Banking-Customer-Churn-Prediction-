import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Users, Brain, BarChart3, Heart, Upload, FileText, Settings, LogOut, TrendingUp } from 'lucide-react'
import useAppStore from '@/store/useAppStore'
import clsx from 'clsx'

const NAV = [
  { section: 'Overview', items: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ]},
  { section: 'Intelligence', items: [
    { id: 'customers', label: 'Customers', icon: Users, badge: '77' },
    { id: 'ml',        label: 'ML Models', icon: Brain },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'retention', label: 'Retention', icon: Heart },
  ]},
  { section: 'Data', items: [
    { id: 'upload',  label: 'Upload & Predict', icon: Upload },
    { id: 'reports', label: 'Reports',          icon: FileText },
  ]},
  { section: 'System', items: [
    { id: 'admin', label: 'Admin Panel', icon: Settings },
  ]},
]

export default function Sidebar() {
  const { currentPage, setPage, sidebarOpen } = useAppStore()

  return (
    <AnimatePresence initial={false}>
      {sidebarOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 240, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col bg-white border-r border-gray-200 h-screen flex-shrink-0 overflow-hidden"
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 px-4 py-4 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-800 to-teal-600 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-gray-900 text-base whitespace-nowrap">ChurnZero AI</span>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
            {NAV.map(group => (
              <div key={group.section}>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-1">{group.section}</p>
                {group.items.map(item => {
                  const Icon = item.icon
                  const active = currentPage === item.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => setPage(item.id)}
                      className={clsx(
                        'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                        active ? 'bg-blue-50 text-blue-800' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                      )}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </nav>

          {/* User */}
          <div className="p-3 border-t border-gray-100">
            <button
              onClick={() => setPage('landing')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-700 to-teal-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AK</div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">Analyst Kumar</p>
                <p className="text-xs text-gray-400 truncate">Risk Analytics Lead</p>
              </div>
              <LogOut className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

import { useState } from 'react'
import { Menu, Bell, Download, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useAppStore from '@/store/useAppStore'
import clsx from 'clsx'

const PAGE_TITLES = {
  dashboard: 'Dashboard', customers: 'Customer Intelligence', ml: 'ML Models & Performance',
  analytics: 'Advanced Analytics', retention: 'Retention Engine', upload: 'Upload & Batch Predict',
  reports: 'Reports', admin: 'Admin Panel',
}

export default function Topbar() {
  const { currentPage, toggleSidebar, notifications, markAllRead } = useAppStore()
  const [notifOpen, setNotifOpen] = useState(false)
  const unread = notifications.filter(n => !n.read).length

  const TYPE_COLORS = { critical: 'bg-red-500', warning: 'bg-amber-500', info: 'bg-blue-500' }

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center gap-3 px-4 flex-shrink-0 z-20">
      <button onClick={toggleSidebar} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
        <Menu className="w-5 h-5" />
      </button>

      <h1 className="font-display font-bold text-gray-900 text-base flex-1">{PAGE_TITLES[currentPage] || 'ChurnZero AI'}</h1>

      <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 w-56">
        <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
        <input className="bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 w-full" placeholder="Search customers…" />
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(o => !o)}
            className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-40"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <span className="font-display font-bold text-sm">Notifications</span>
                    <button onClick={markAllRead} className="text-xs text-blue-600 hover:text-blue-800 font-medium">Mark all read</button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                    {notifications.map(n => (
                      <div key={n.id} className={clsx('flex gap-3 px-4 py-3 transition-colors', !n.read && 'bg-blue-50/50')}>
                        <div className={clsx('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', TYPE_COLORS[n.type])} />
                        <div>
                          <p className="text-xs text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: n.text }} />
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
          <Download className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}

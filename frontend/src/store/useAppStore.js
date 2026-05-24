import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // Auth
  user: { name: 'Analyst Kumar', role: 'admin', email: 'admin@churnzero.ai' },
  isAuthenticated: true,

  // UI
  currentPage: 'dashboard',
  sidebarOpen: true,
  notifications: [
    { id: 1, text: '1,299 critical-risk customers detected', time: '2m ago', read: false, type: 'critical' },
    { id: 2, text: 'Revenue at risk increased to ₹9.7M (+8.5%)', time: '15m ago', read: false, type: 'warning' },
    { id: 3, text: 'Batch prediction complete: 8,101 customers scored', time: '1h ago', read: false, type: 'info' },
    { id: 4, text: 'Model retrain scheduled for 2 AM tonight', time: '3h ago', read: true, type: 'info' },
  ],

  setPage: (page) => set({ currentPage: page }),
  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
  markAllRead: () => set(s => ({ notifications: s.notifications.map(n => ({ ...n, read: true })) })),
  unreadCount: () => get().notifications.filter(n => !n.read).length,
}))

export default useAppStore

import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Search, Bell, RefreshCw, ChevronDown, Menu,
  CheckCircle, AlertTriangle, Info, LogOut, User, Settings
} from 'lucide-react'

const pageTitles = {
  '/dashboard': { title: 'Executive Dashboard', sub: 'Real-time operational overview' },
  '/sales': { title: 'Sales Management', sub: 'Orders, quotations & invoices' },
  '/inventory': { title: 'Inventory', sub: 'Stock levels & warehouse management' },
  '/inventory/catalog': { title: 'Product Catalog', sub: 'SKU management & pricing' },
  '/inventory/movements': { title: 'Stock Movements', sub: 'Transfer & adjustment history' },
  '/batch': { title: 'Batch Operations', sub: 'BL processing & cost allocation' },
  '/purchasing': { title: 'Purchasing', sub: 'Vendor orders & procurement' },
  '/marketplace/mercadolibre': { title: 'Mercado Libre', sub: 'Channel sync & listings' },
  '/marketplace/amazon': { title: 'Amazon Seller', sub: 'FBA/FBM management' },
  '/marketplace/woocommerce': { title: 'WooCommerce', sub: 'Store sync & webhooks' },
  '/logistics': { title: 'Logistics Tracker', sub: 'Shipment & container tracking' },
  '/returns': { title: 'Returns Pipeline', sub: 'Inspection & refund workflow' },
  '/accounting': { title: 'Accounting', sub: 'Invoices, payments & aging' },
  '/reports': { title: 'Reports', sub: 'Analytics & data export' },
  '/settings': { title: 'Settings', sub: 'System configuration' },
}

const notifications = [
  { id: 1, type: 'success', msg: 'Shipment CONT-8821 arrived at warehouse', time: '2m ago' },
  { id: 2, type: 'warning', msg: 'Low stock alert: SKU-PRD-441 below threshold', time: '8m ago' },
  { id: 3, type: 'info', msg: 'Amazon API sync completed — 128 orders synced', time: '1h ago' },
  { id: 4, type: 'warning', msg: 'Return RMA-0034 requires inspection', time: '2h ago' },
]

const typeIcon = { success: CheckCircle, warning: AlertTriangle, info: Info }
const typeColor = {
  success: 'text-emerald-500',
  warning: 'text-amber-500',
  info: 'text-blue-500',
}

export default function Topbar({ onMenuOpen }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [syncing, setSyncing] = useState(false)

  const pageInfo = pageTitles[location.pathname] || { title: 'Oddo_Teknes ERP', sub: '' }

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 2000)
  }

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 lg:px-6 h-16 flex items-center gap-4" style={{boxShadow:'0 2px 12px rgba(15,23,42,0.07)'}}>
      {/* Mobile Menu Toggle */}
      <button
        onClick={onMenuOpen}
        className="lg:hidden p-2 rounded-xl text-gray-500 hover:text-primary hover:bg-gray-100 transition-all"
      >
        <Menu size={20} />
      </button>

      {/* Page Title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-bold text-dark truncate">{pageInfo.title}</h1>
        {pageInfo.sub && <p className="text-xs text-gray-400 leading-none hidden sm:block">{pageInfo.sub}</p>}
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 w-52 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
        <Search size={14} className="text-gray-400 flex-shrink-0" />
        <input className="bg-transparent text-sm w-full outline-none placeholder-gray-400" placeholder="Search..." />
      </div>

      {/* Sync Status */}
      <button
        onClick={handleSync}
        className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all duration-200 ${
          syncing
            ? 'border-amber-200 bg-amber-50 text-amber-600'
            : 'border-emerald-200 bg-emerald-50 text-emerald-600 hover:border-emerald-300'
        }`}
      >
        <RefreshCw size={12} className={syncing ? 'animate-spin' : ''} />
        {syncing ? 'Syncing...' : 'Synced'}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false) }}
          className="relative p-2 rounded-xl text-gray-500 hover:text-primary hover:bg-gray-50 transition-all"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in">
            <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
              <span className="text-sm font-semibold text-dark">Notifications</span>
              <span className="badge badge-danger">{notifications.length} new</span>
            </div>
            <div className="divide-y divide-gray-50">
              {notifications.map(n => {
                const Icon = typeIcon[n.type]
                return (
                  <div key={n.id} className="flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <Icon size={16} className={`${typeColor[n.type]} flex-shrink-0 mt-0.5`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 leading-relaxed">{n.msg}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="px-4 py-2.5 border-t border-gray-50 text-center">
              <button className="text-xs text-primary hover:underline font-medium">View all notifications</button>
            </div>
          </div>
        )}
      </div>

      {/* User Menu */}
      <div className="relative">
        <button
          onClick={() => { setUserOpen(!userOpen); setNotifOpen(false) }}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-50 transition-all"
        >
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white text-xs font-bold">OT</span>
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold text-dark leading-none">Admin</div>
            <div className="text-[10px] text-gray-400">Super Admin</div>
          </div>
          <ChevronDown size={12} className="text-gray-400 hidden md:block" />
        </button>

        {userOpen && (
          <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in">
            <div className="px-4 py-3 border-b border-gray-50">
              <div className="text-sm font-semibold text-dark">Admin User</div>
              <div className="text-xs text-gray-400">admin@oddoteknes.com</div>
            </div>
            <div className="py-1">
              <button onClick={() => navigate('/settings')} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary w-full text-left transition-colors">
                <User size={14} /> Profile
              </button>
              <button onClick={() => navigate('/settings')} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary w-full text-left transition-colors">
                <Settings size={14} /> Settings
              </button>
              <button onClick={() => navigate('/login')} className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 w-full text-left transition-colors">
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

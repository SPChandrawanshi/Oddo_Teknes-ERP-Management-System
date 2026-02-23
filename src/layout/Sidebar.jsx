import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingCart, Package, Layers, ShoppingBag,
  Store, Truck, RotateCcw, Receipt, BarChart3, Settings,
  ChevronDown, ChevronRight, Globe, X, Menu,
  Zap, Box
} from 'lucide-react'

const menuItems = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    path: '/dashboard',
  },
  {
    icon: ShoppingCart,
    label: 'Sales',
    path: '/sales',
    sub: [
      { label: 'Sales Overview', path: '/sales' },
      { label: 'Order Detail', path: '/sales/SO-2024' },
    ],
  },
  {
    icon: Package,
    label: 'Inventory',
    path: '/inventory',
    sub: [
      { label: 'Overview', path: '/inventory' },
      { label: 'Product Catalog', path: '/inventory/catalog' },
      { label: 'Stock Movement', path: '/inventory/movements' },
    ],
  },
  {
    icon: Layers,
    label: 'Batch Operations',
    path: '/batch',
  },
  {
    icon: ShoppingBag,
    label: 'Purchasing',
    path: '/purchasing',
    sub: [
      { label: 'Dashboard', path: '/purchasing' },
      { label: 'Order Detail', path: '/purchasing/PO-001' },
    ],
  },
  {
    icon: Store,
    label: 'Marketplace',
    path: '/marketplace',
    sub: [
      { label: 'Mercado Libre', path: '/marketplace/mercadolibre' },
      { label: 'Amazon', path: '/marketplace/amazon' },
      { label: 'WooCommerce', path: '/marketplace/woocommerce' },
    ],
  },
  {
    icon: Truck,
    label: 'Logistics',
    path: '/logistics',
  },
  {
    icon: RotateCcw,
    label: 'Returns',
    path: '/returns',
  },
  {
    icon: Receipt,
    label: 'Accounting',
    path: '/accounting',
  },
  {
    icon: BarChart3,
    label: 'Reports',
    path: '/reports',
  },
  {
    icon: Settings,
    label: 'Settings',
    path: '/settings',
  },
]

function SidebarItem({ item, collapsed, onClose }) {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const Icon = item.icon
  const isActive = location.pathname === item.path ||
    (item.sub && item.sub.some(s => location.pathname.startsWith(s.path)))

  if (item.sub) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={`sidebar-link w-full ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
        >
          <Icon size={18} className="flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </>
          )}
        </button>
        {open && !collapsed && (
          <div className="ml-6 mt-1 flex flex-col gap-0.5">
            {item.sub.map(s => (
              <NavLink
                key={s.path}
                to={s.path}
                end={s.path === item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                <span className="w-1 h-1 rounded-full bg-current" />
                {s.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.path}
      onClick={onClose}
      className={({ isActive }) =>
        `sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`
      }
    >
      <Icon size={18} className="flex-shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

export default function Sidebar({ mobileOpen, onClose }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-40 flex flex-col bg-sidebar border-r border-white/5
          transition-all duration-300 ease-in-out [box-shadow:4px_0_24px_rgba(15,23,42,0.18)]
          ${collapsed ? 'w-16' : 'w-60'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <div>
                <div className="text-white text-sm font-bold leading-none">Oddo_Teknes</div>
                <div className="text-slate-400 text-[10px] font-medium">ERP Platform</div>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center mx-auto">
              <Zap size={16} className="text-white" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all"
          >
            <Menu size={16} />
          </button>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 flex flex-col gap-0.5 scrollbar-hide">
          {!collapsed && (
            <div className="px-3 mb-2">
              <span className="text-slate-500 text-[10px] font-semibold uppercase tracking-widest">Main Menu</span>
            </div>
          )}
          {menuItems.map(item => (
            <SidebarItem key={item.path} item={item} collapsed={collapsed} onClose={onClose} />
          ))}
        </nav>

        {/* Bottom User */}
        <div className="px-3 py-3 border-t border-white/10">
          <div className={`flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/10 cursor-pointer transition-all`}>
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">OT</span>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-white text-xs font-semibold truncate">Admin User</div>
                <div className="text-slate-400 text-[10px]">Super Admin</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Spacer */}
      <div className={`hidden lg:block flex-shrink-0 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`} />
    </>
  )
}

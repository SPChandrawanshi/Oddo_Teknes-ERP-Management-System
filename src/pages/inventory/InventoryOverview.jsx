import { useNavigate } from 'react-router-dom'
import {
  Package, Clock, Truck, RotateCcw, ArrowRight,
  TrendingUp, AlertTriangle, Warehouse
} from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'

const widgets = [
  { label: 'Available Stock', value: '92,450 u', sub: 'Across all warehouses', icon: Package, color: 'bg-emerald-500', light: 'bg-emerald-50', textColor: 'text-emerald-600' },
  { label: 'Reserved Stock', value: '34,512 u', sub: 'Pending fulfillment', icon: Clock, color: 'bg-blue-500', light: 'bg-blue-50', textColor: 'text-blue-600' },
  { label: 'Incoming Shipments', value: '4 containers', sub: 'EST. arrival this week', icon: Truck, color: 'bg-primary', light: 'bg-primary/10', textColor: 'text-primary' },
  { label: 'Returns Queue', value: '16 items', sub: 'Awaiting inspection', icon: RotateCcw, color: 'bg-amber-500', light: 'bg-amber-50', textColor: 'text-amber-600' },
]

const warehouses = [
  { id: 'WH-BUE-01', name: 'Buenos Aires', skus: 1240, used: 78, cap: 100, alert: false },
  { id: 'WH-COR-02', name: 'Córdoba', skus: 680, used: 45, cap: 80, alert: false },
  { id: 'WH-ROS-03', name: 'Rosario', skus: 920, used: 92, cap: 100, alert: true },
  { id: 'WH-MZA-04', name: 'Mendoza', skus: 340, used: 33, cap: 60, alert: false },
  { id: 'WH-SAL-05', name: 'Salta', skus: 510, used: 67, cap: 80, alert: false },
  { id: 'WH-TUC-06', name: 'Tucumán', skus: 190, used: 28, cap: 40, alert: false },
]

const radarData = [
  { subject: 'Electronics', A: 88 },
  { subject: 'Cables', A: 65 },
  { subject: 'Accessories', A: 42 },
  { subject: 'Tools', A: 76 },
  { subject: 'Hardware', A: 55 },
  { subject: 'Adapters', A: 91 },
]

const capColor = (pct) => {
  if (pct >= 90) return 'bg-red-500 text-red-600'
  if (pct >= 70) return 'bg-amber-500 text-amber-600'
  return 'bg-emerald-500 text-emerald-600'
}

export default function InventoryOverview() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      {/* Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {widgets.map(w => {
          const Icon = w.icon
          return (
            <div key={w.label} className="stat-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
              <div className={`w-10 h-10 ${w.light} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={w.textColor} />
              </div>
              <div className="text-xl font-bold text-dark">{w.value}</div>
              <div className="text-xs font-medium text-dark mt-0.5">{w.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{w.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Navigation shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { label: 'Product Catalog', sub: 'Browse & manage all SKUs', path: '/inventory/catalog', icon: Package },
          { label: 'Stock Movements', sub: 'View transfer timeline', path: '/inventory/movements', icon: TrendingUp },
          { label: 'Batch Operations', sub: 'Process incoming containers', path: '/batch', icon: Truck },
        ].map(item => {
          const Icon = item.icon
          return (
            <button key={item.label} onClick={() => navigate(item.path)}
              className="card flex items-center gap-4 text-left hover:border-primary/30 hover:shadow-card-hover transition-all duration-200 group border border-transparent">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-all">
                <Icon size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-dark">{item.label}</div>
                <div className="text-xs text-gray-400">{item.sub}</div>
              </div>
              <ArrowRight size={14} className="text-gray-300 group-hover:text-primary transition-all" />
            </button>
          )
        })}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Warehouse Grid Map */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Warehouse Network</div>
              <div className="text-xs text-gray-400">6 active warehouses</div>
            </div>
            <Warehouse size={16} className="text-primary" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {warehouses.map(wh => {
              const pct = Math.round((wh.used / wh.cap) * 100)
              const [barCls, txtCls] = capColor(pct).split(' ')
              return (
                <div key={wh.id} className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:shadow-md ${wh.alert ? 'border-red-200 bg-red-50/50' : 'border-gray-100 bg-gray-50/50 hover:border-primary/30'}`}>
                  {wh.alert && (
                    <div className="absolute top-2 right-2">
                      <AlertTriangle size={12} className="text-red-500" />
                    </div>
                  )}
                  <div className="text-xs font-mono font-bold text-primary mb-1">{wh.id}</div>
                  <div className="text-sm font-semibold text-dark">{wh.name}</div>
                  <div className="text-xs text-gray-400 mb-2">{wh.skus} SKUs</div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${barCls} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className={`text-xs font-semibold mt-1 ${txtCls}`}>{pct}% full</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Radar Chart */}
        <div className="card">
          <div className="section-title mb-1">Stock by Category</div>
          <div className="text-xs text-gray-400 mb-4">Utilization heatmap</div>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#f0f0f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
              <Radar name="Stock %" dataKey="A" stroke="#01A3A4" fill="#01A3A4" fillOpacity={0.2} strokeWidth={2} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

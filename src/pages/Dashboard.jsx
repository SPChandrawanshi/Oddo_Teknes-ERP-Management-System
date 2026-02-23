import { useState } from 'react'
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import {
  ShoppingCart, DollarSign, Package, Truck, AlertCircle,
  TrendingUp, TrendingDown, ArrowUpRight, Activity, Clock
} from 'lucide-react'

const channelData = [
  { month: 'Sep', ml: 42000, amazon: 28000, woo: 15000 },
  { month: 'Oct', ml: 48000, amazon: 32000, woo: 18000 },
  { month: 'Nov', ml: 55000, amazon: 38000, woo: 22000 },
  { month: 'Dec', ml: 72000, amazon: 51000, woo: 31000 },
  { month: 'Jan', ml: 61000, amazon: 44000, woo: 27000 },
  { month: 'Feb', ml: 68000, amazon: 49000, woo: 29000 },
]

const orderTimeline = [
  { day: 'Mon', orders: 124 }, { day: 'Tue', orders: 156 },
  { day: 'Wed', orders: 142 }, { day: 'Thu', orders: 189 },
  { day: 'Fri', orders: 231 }, { day: 'Sat', orders: 198 },
  { day: 'Sun', orders: 87 },
]

const heatmapData = [
  { warehouse: 'WH-BUE-01', used: 78, capacity: 100, location: 'Buenos Aires' },
  { warehouse: 'WH-COR-02', used: 45, capacity: 80, location: 'Córdoba' },
  { warehouse: 'WH-ROS-03', used: 92, capacity: 100, location: 'Rosario' },
  { warehouse: 'WH-MZA-04', used: 33, capacity: 60, location: 'Mendoza' },
  { warehouse: 'WH-SAL-05', used: 67, capacity: 80, location: 'Salta' },
]

const shipments = [
  { id: 'CONT-8821', origin: 'Shanghai', status: 'In Transit', eta: 'Feb 26', progress: 65 },
  { id: 'CONT-7742', origin: 'Rotterdam', status: 'At Port', eta: 'Feb 24', progress: 90 },
  { id: 'CONT-9103', origin: 'Miami', status: 'Customs', eta: 'Feb 25', progress: 80 },
  { id: 'CONT-6654', origin: 'Hong Kong', status: 'Departed', eta: 'Mar 05', progress: 25 },
]

const lowStock = [
  { sku: 'PRD-441', name: 'Widget Pro X', qty: 8, min: 50, location: 'WH-BUE-01' },
  { sku: 'PRD-227', name: 'Connector 3A', qty: 12, min: 100, location: 'WH-ROS-03' },
  { sku: 'PRD-889', name: 'Adapter USB-C', qty: 3, min: 30, location: 'WH-COR-02' },
  { sku: 'PRD-312', name: 'Cable Fiber 2m', qty: 20, min: 75, location: 'WH-BUE-01' },
]

const kpis = [
  { label: 'Daily Orders', value: '1,247', change: '+12.4%', up: true, icon: ShoppingCart, color: 'bg-blue-500', light: 'bg-blue-50' },
  { label: 'Marketplace Revenue', value: '$146,800', change: '+8.1%', up: true, icon: DollarSign, color: 'bg-primary', light: 'bg-primary/10' },
  { label: 'Reserved Inventory', value: '34,512 u', change: '-2.3%', up: false, icon: Package, color: 'bg-purple-500', light: 'bg-purple-50' },
  { label: 'Pending Deliveries', value: '284', change: '+5.7%', up: false, icon: Truck, color: 'bg-amber-500', light: 'bg-amber-50' },
  { label: 'Failed Sync Events', value: '7', change: '-91%', up: true, icon: AlertCircle, color: 'bg-red-500', light: 'bg-red-50' },
]

const heatColor = (pct) => {
  if (pct >= 90) return 'bg-red-500'
  if (pct >= 70) return 'bg-amber-500'
  if (pct >= 50) return 'bg-yellow-400'
  return 'bg-emerald-500'
}

const statusBadge = (s) => {
  const map = {
    'In Transit': 'badge-info',
    'At Port': 'badge-warning',
    'Customs': 'badge-danger',
    'Departed': 'badge-success',
  }
  return map[s] || 'badge-info'
}

export default function Dashboard() {
  const [activeChannel, setActiveChannel] = useState('all')

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map(k => {
          const Icon = k.icon
          return (
            <div key={k.label} className="stat-card group cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${k.light} flex items-center justify-center`}>
                  <Icon size={18} className={`text-${k.color.replace('bg-', '')}`} style={{ color: k.color === 'bg-primary' ? '#01A3A4' : undefined }} />
                </div>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${k.up ? 'text-emerald-600' : 'text-red-500'}`}>
                  {k.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {k.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-dark">{k.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{k.label}</div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Channel Performance */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Channel Performance</div>
              <div className="text-xs text-gray-400">Revenue by marketplace — last 6 months</div>
            </div>
            <div className="flex gap-1">
              {['all', 'ml', 'amazon', 'woo'].map(c => (
                <button
                  key={c}
                  onClick={() => setActiveChannel(c)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${activeChannel === c ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  {c === 'all' ? 'All' : c === 'ml' ? 'ML' : c === 'amazon' ? 'Amazon' : 'Woo'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={channelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, '']} />
              <Legend iconType="circle" iconSize={8} />
              {(activeChannel === 'all' || activeChannel === 'ml') && <Line type="monotone" dataKey="ml" name="Mercado Libre" stroke="#01A3A4" strokeWidth={2.5} dot={false} />}
              {(activeChannel === 'all' || activeChannel === 'amazon') && <Line type="monotone" dataKey="amazon" name="Amazon" stroke="#F59E0B" strokeWidth={2.5} dot={false} />}
              {(activeChannel === 'all' || activeChannel === 'woo') && <Line type="monotone" dataKey="woo" name="WooCommerce" stroke="#8B5CF6" strokeWidth={2.5} dot={false} />}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Order Timeline */}
        <div className="card">
          <div className="mb-4">
            <div className="section-title">Order Timeline</div>
            <div className="text-xs text-gray-400">This week's order volume</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={orderTimeline}>
              <defs>
                <linearGradient id="ordersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#01A3A4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#01A3A4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="orders" stroke="#01A3A4" strokeWidth={2.5} fill="url(#ordersGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Inventory Heatmap */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Warehouse Heatmap</div>
              <div className="text-xs text-gray-400">Capacity utilization</div>
            </div>
            <Activity size={16} className="text-primary" />
          </div>
          <div className="flex flex-col gap-3">
            {heatmapData.map(w => {
              const pct = Math.round((w.used / w.capacity) * 100)
              return (
                <div key={w.warehouse} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-dark">{w.warehouse}</span>
                    <span className="text-gray-500">{pct}% ({w.location})</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${heatColor(pct)} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50">
            {[['bg-emerald-500', '<50%'], ['bg-yellow-400', '50-70%'], ['bg-amber-500', '70-90%'], ['bg-red-500', '>90%']].map(([c, l]) => (
              <div key={l} className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className={`w-2.5 h-2.5 rounded-full ${c}`} />
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Live Shipment Feed */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Live Shipment Feed</div>
              <div className="text-xs text-gray-400">Active containers status</div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse-slow" />
              <span className="text-xs text-emerald-600 font-medium">Live</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {shipments.map(s => (
              <div key={s.id} className="p-3 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-dark">{s.id}</span>
                    <span className={`badge ${statusBadge(s.status)}`}>{s.status}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={10} />
                    ETA {s.eta}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                  <span>From {s.origin}</span>
                  <span>{s.progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${s.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Monitor */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Low Stock Monitor</div>
              <div className="text-xs text-gray-400">Items below minimum threshold</div>
            </div>
            <span className="badge badge-danger">{lowStock.length} alerts</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="table-header text-left pb-2">SKU</th>
                  <th className="table-header text-left pb-2">Product</th>
                  <th className="table-header text-right pb-2">Qty</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map(item => (
                  <tr key={item.sku} className="table-row">
                    <td className="py-2.5 pr-2">
                      <span className="text-xs text-primary font-mono font-semibold">{item.sku}</span>
                    </td>
                    <td className="py-2.5 pr-2">
                      <div className="text-xs font-medium text-dark">{item.name}</div>
                      <div className="text-[10px] text-gray-400">{item.location}</div>
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="text-xs font-bold text-red-600">{item.qty}</div>
                      <div className="text-[10px] text-gray-400">min: {item.min}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn-outline w-full mt-4 text-xs py-2">
            View All Alerts
          </button>
        </div>
      </div>
    </div>
  )
}

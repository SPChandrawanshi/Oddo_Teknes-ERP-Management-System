import { useState } from 'react'
import {
  BarChart2, Package, Store, DollarSign,
  Download, Calendar, ChevronRight, Filter
} from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'

const reportsConfig = [
  {
    id: 'sales', icon: BarChart2, label: 'Sales Report', color: 'text-blue-600', bg: 'bg-blue-50',
    kpis: [['Total Sales', '$234,800'], ['Orders', '1,842'], ['Avg Order', '$127.5']],
  },
  {
    id: 'inventory', icon: Package, label: 'Inventory Report', color: 'text-emerald-600', bg: 'bg-emerald-50',
    kpis: [['Total SKUs', '312'], ['Stock Value', '$892,400'], ['Turnover Rate', '4.2x']],
  },
  {
    id: 'marketplace', icon: Store, label: 'Marketplace Report', color: 'text-purple-600', bg: 'bg-purple-50',
    kpis: [['Total Channels', '3'], ['Sync Events', '8,420'], ['Failed Syncs', '7']],
  },
  {
    id: 'financial', icon: DollarSign, label: 'Financial Report', color: 'text-amber-600', bg: 'bg-amber-50',
    kpis: [['Net Revenue', '$184,000'], ['COGS', '$112,000'], ['Gross Margin', '39.1%']],
  },
]

const salesTrend = [
  { month: 'Sep', value: 38000 }, { month: 'Oct', value: 45000 }, { month: 'Nov', value: 52000 },
  { month: 'Dec', value: 71000 }, { month: 'Jan', value: 58000 }, { month: 'Feb', value: 63000 },
]

const channelPie = [
  { name: 'Mercado Libre', value: 48 },
  { name: 'Amazon', value: 33 },
  { name: 'WooCommerce', value: 19 },
]
const PIE_COLORS = ['#FFE600', '#FF9900', '#7F54B3']

const topProducts = [
  { name: 'Widget Pro X', revenue: 42000 },
  { name: 'Connector 3A', revenue: 28000 },
  { name: 'Switch 8-Port', revenue: 22000 },
  { name: 'HDMI Cable 4K', revenue: 18000 },
  { name: 'Router AC1200', revenue: 14000 },
]

export default function Reports() {
  const [active, setActive] = useState('sales')
  const [dateRange, setDateRange] = useState('30d')

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Bar */}
      <div className="card flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="flex items-center gap-2 flex-1">
          <Calendar size={15} className="text-gray-400" />
          <span className="text-sm font-medium text-dark">Report Period:</span>
          <div className="flex gap-1">
            {['7d', '30d', '90d', '12m'].map(d => (
              <button key={d} onClick={() => setDateRange(d)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${dateRange === d ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn-outline text-xs flex items-center gap-1.5">
            <Filter size={12} /> Advanced Filter
          </button>
          <button className="btn-primary text-xs flex items-center gap-1.5">
            <Download size={12} /> Export All
          </button>
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {reportsConfig.map(r => {
          const Icon = r.icon
          return (
            <button key={r.id} onClick={() => setActive(r.id)}
              className={`card text-left transition-all duration-200 group ${active === r.id ? 'ring-2 ring-primary shadow-card-hover -translate-y-0.5' : 'hover:shadow-card-hover hover:-translate-y-0.5'}`}>
              <div className={`w-10 h-10 ${r.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={r.color} />
              </div>
              <div className="text-sm font-bold text-dark">{r.label}</div>
              <div className="flex flex-col gap-1 mt-3">
                {r.kpis.map(([label, val]) => (
                  <div key={label} className="flex justify-between text-xs">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-semibold text-dark">{val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-all">
                View Report <ChevronRight size={11} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Charts based on active report */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card">
          <div className="section-title mb-1">
            {active === 'sales' ? 'Sales Trend' : active === 'inventory' ? 'Stock Levels' : active === 'marketplace' ? 'Channel Revenue' : 'Profit Trend'}
          </div>
          <div className="text-xs text-gray-400 mb-4">Last 6 months</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={salesTrend} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, '']} />
              <Bar dataKey="value" fill="#01A3A4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="section-title mb-1">Channel Distribution</div>
          <div className="text-xs text-gray-400 mb-4">Revenue by marketplace</div>
          <div className="flex flex-col lg:flex-row items-center gap-4">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={channelPie} cx="50%" cy="50%" outerRadius={70} dataKey="value">
                  {channelPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={v => [`${v}%`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 min-w-[140px]">
              {channelPie.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-600 flex-1">{d.name}</span>
                  <span className="font-bold text-dark">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="section-title">Top Products by Revenue</div>
          <button className="btn-outline text-xs flex items-center gap-1.5">
            <Download size={12} /> Export CSV
          </button>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={topProducts} layout="vertical" barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={130} />
            <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#01A3A4" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

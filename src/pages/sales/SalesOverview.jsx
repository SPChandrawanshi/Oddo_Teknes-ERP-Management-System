import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FileText, CheckCircle2, Clock, DollarSign,
  Search, Filter, ChevronRight, ArrowUpRight, Download
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const salesData = [
  { month: 'Sep', value: 38000 }, { month: 'Oct', value: 45000 },
  { month: 'Nov', value: 52000 }, { month: 'Dec', value: 71000 },
  { month: 'Jan', value: 58000 }, { month: 'Feb', value: 63000 },
]

const orders = [
  { id: 'SO-2024', channel: 'Mercado Libre', customer: 'Distribuidora Norte SA', status: 'Confirmed', amount: '$8,420', eta: 'Feb 26', items: 14 },
  { id: 'SO-2023', channel: 'Amazon', customer: 'Tech Solutions LLC', status: 'Invoiced', amount: '$3,150', eta: 'Feb 25', items: 6 },
  { id: 'SO-2022', channel: 'WooCommerce', customer: 'Retail Express', status: 'Pending', amount: '$12,800', eta: 'Feb 28', items: 22 },
  { id: 'SO-2021', channel: 'Mercado Libre', customer: 'Electro Mundo', status: 'Delivered', amount: '$5,670', eta: 'Feb 22', items: 9 },
  { id: 'SO-2020', channel: 'Amazon', customer: 'Global Trade Co', status: 'Confirmed', amount: '$19,200', eta: 'Mar 02', items: 31 },
  { id: 'SO-2019', channel: 'WooCommerce', customer: 'Casa Digital', status: 'Pending', amount: '$2,340', eta: 'Feb 27', items: 4 },
  { id: 'SO-2018', channel: 'Mercado Libre', customer: 'ComercioMax', status: 'Cancelled', amount: '$7,890', eta: '—', items: 11 },
]

const STATUS_BADGE = {
  'Confirmed': 'badge-success',
  'Pending': 'badge-warning',
  'Invoiced': 'badge-info',
  'Delivered': 'badge-primary',
  'Cancelled': 'badge-danger',
}

const CHANNEL_COLOR = {
  'Mercado Libre': 'text-yellow-600 bg-yellow-50',
  'Amazon': 'text-orange-600 bg-orange-50',
  'WooCommerce': 'text-purple-600 bg-purple-50',
}

export default function SalesOverview() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const perPage = 5

  const statuses = ['All', 'Confirmed', 'Pending', 'Invoiced', 'Delivered', 'Cancelled']

  const filtered = orders.filter(o =>
    (statusFilter === 'All' || o.status === statusFilter) &&
    (o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase()))
  )
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(filtered.length / perPage)

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Quotations', value: '38', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Confirmed Orders', value: '142', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Invoices Pending', value: '21', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Payments Received', value: '$63,400', icon: DollarSign, color: 'text-primary', bg: 'bg-primary/10' },
        ].map(c => {
          const Icon = c.icon
          return (
            <div key={c.label} className="card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
              <div className={`w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={c.color} style={c.color === 'text-primary' ? { color: '#01A3A4' } : {}} />
              </div>
              <div className="text-2xl font-bold text-dark">{c.value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{c.label}</div>
            </div>
          )
        })}
      </div>

      {/* Sales Trend Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="section-title">Monthly Sales Revenue</div>
            <div className="text-xs text-gray-400">All channels combined</div>
          </div>
          <button className="btn-outline text-xs flex items-center gap-1.5">
            <Download size={13} /> Export
          </button>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={salesData} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
            <Bar dataKey="value" fill="#01A3A4" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Orders Table */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="section-title">Sales Orders</div>
            <div className="text-xs text-gray-400">{filtered.length} orders total</div>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
              <Search size={13} className="text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} className="bg-transparent text-sm outline-none w-32 placeholder-gray-400" placeholder="Search..." />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-primary hover:text-primary transition-all">
              <Filter size={13} />
            </button>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex gap-1.5 flex-wrap mb-4">
          {statuses.map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1) }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${statusFilter === s ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-header text-left pb-3 pr-4">Order ID</th>
                <th className="table-header text-left pb-3 pr-4">Channel</th>
                <th className="table-header text-left pb-3 pr-4">Customer</th>
                <th className="table-header text-left pb-3 pr-4 hidden md:table-cell">Status</th>
                <th className="table-header text-right pb-3 pr-4">Amount</th>
                <th className="table-header text-left pb-3 hidden lg:table-cell">ETA</th>
                <th className="table-header pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(o => (
                <tr key={o.id} className="table-row cursor-pointer" onClick={() => navigate(`/sales/${o.id}`)}>
                  <td className="py-3 pr-4">
                    <span className="font-mono text-xs font-semibold text-primary">{o.id}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CHANNEL_COLOR[o.channel]}`}>{o.channel}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="text-sm font-medium text-dark">{o.customer}</div>
                    <div className="text-xs text-gray-400">{o.items} items</div>
                  </td>
                  <td className="py-3 pr-4 hidden md:table-cell">
                    <span className={`badge ${STATUS_BADGE[o.status]}`}>{o.status}</span>
                  </td>
                  <td className="py-3 pr-4 text-right font-semibold text-dark">{o.amount}</td>
                  <td className="py-3 pr-4 text-gray-500 text-xs hidden lg:table-cell">{o.eta}</td>
                  <td className="py-3">
                    <ChevronRight size={14} className="text-gray-300" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
            <span className="text-xs text-gray-400">Page {page} of {totalPages}</span>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${page === i + 1 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

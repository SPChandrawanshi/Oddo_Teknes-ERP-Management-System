import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ShoppingBag, Package, Ship, ChevronRight, TrendingUp } from 'lucide-react'

const vendorSpend = [
  { vendor: 'ABC Corp', spend: 48000 },
  { vendor: 'XYZ Ltd', spend: 35000 },
  { vendor: 'Global Imp', spend: 62000 },
  { vendor: 'Tech Parts', spend: 29000 },
  { vendor: 'ManuCo', spend: 41000 },
]

const openPOs = [
  { id: 'PO-001', vendor: 'Global Import SA', items: 8, value: '$62,400', status: 'Confirmed', eta: 'Feb 26' },
  { id: 'PO-002', vendor: 'ABC Corp', items: 5, value: '$48,000', status: 'Pending', eta: 'Mar 02' },
  { id: 'PO-003', vendor: 'XYZ Electronics Ltd', items: 12, value: '$35,200', status: 'Shipped', eta: 'Feb 28' },
  { id: 'PO-004', vendor: 'Tech Parts Co', items: 3, value: '$29,100', status: 'Draft', eta: 'Mar 10' },
]

const containers = [
  { id: 'CONT-8821', vendor: 'Global Import SA', origin: 'Shanghai', eta: 'Feb 26', status: 'In Transit' },
  { id: 'CONT-7742', vendor: 'ABC Corp', origin: 'Rotterdam', eta: 'Feb 24', status: 'At Port' },
  { id: 'CONT-6654', vendor: 'XYZ Electronics', origin: 'Hong Kong', eta: 'Mar 05', status: 'Departed' },
]

const PO_BADGE = { Confirmed: 'badge-success', Pending: 'badge-warning', Shipped: 'badge-info', Draft: 'bg-gray-100 text-gray-500 badge' }
const CONT_BADGE = { 'In Transit': 'badge-info', 'At Port': 'badge-warning', Departed: 'badge-success' }

export default function PurchaseDashboard() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Open POs', value: '12', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Items Ordered', value: '4,820 u', icon: Package, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Active Containers', value: '3', icon: Ship, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'MTD Spend', value: '$174,700', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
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

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Vendor Spend Chart */}
        <div className="card xl:col-span-2">
          <div className="section-title mb-1">Vendor Spend</div>
          <div className="text-xs text-gray-400 mb-4">Top vendors by total spend (USD)</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={vendorSpend} layout="vertical" barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <YAxis type="category" dataKey="vendor" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Spend']} />
              <Bar dataKey="spend" fill="#01A3A4" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Containers */}
        <div className="card">
          <div className="section-title mb-1">Incoming Containers</div>
          <div className="text-xs text-gray-400 mb-4">Currently in transit</div>
          <div className="flex flex-col gap-3">
            {containers.map(c => (
              <div key={c.id} className="p-3 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold text-primary">{c.id}</span>
                  <span className={`badge ${CONT_BADGE[c.status]}`}>{c.status}</span>
                </div>
                <div className="text-xs text-gray-600 font-medium">{c.vendor}</div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>From {c.origin}</span>
                  <span>ETA {c.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Open POs Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="section-title">Open Purchase Orders</div>
            <div className="text-xs text-gray-400">{openPOs.length} active orders</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-header text-left pb-3 pr-4">PO ID</th>
                <th className="table-header text-left pb-3 pr-4">Vendor</th>
                <th className="table-header text-right pb-3 pr-4">Items</th>
                <th className="table-header text-right pb-3 pr-4">Value</th>
                <th className="table-header text-left pb-3 pr-4">Status</th>
                <th className="table-header text-left pb-3">ETA</th>
                <th className="table-header pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {openPOs.map(po => (
                <tr key={po.id} className="table-row cursor-pointer" onClick={() => navigate(`/purchasing/${po.id}`)}>
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-primary">{po.id}</td>
                  <td className="py-3 pr-4 font-medium text-dark">{po.vendor}</td>
                  <td className="py-3 pr-4 text-right text-gray-600">{po.items}</td>
                  <td className="py-3 pr-4 text-right font-semibold text-dark">{po.value}</td>
                  <td className="py-3 pr-4"><span className={PO_BADGE[po.status]}>{po.status}</span></td>
                  <td className="py-3 pr-4 text-gray-500 text-xs">{po.eta}</td>
                  <td className="py-3"><ChevronRight size={14} className="text-gray-300" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

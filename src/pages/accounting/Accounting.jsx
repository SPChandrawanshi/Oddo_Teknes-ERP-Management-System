import {
  PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { DollarSign, TrendingUp, Clock, FileText } from 'lucide-react'

const invoicePie = [
  { name: 'Paid', value: 68 },
  { name: 'Pending', value: 22 },
  { name: 'Overdue', value: 10 },
]
const PIE_COLORS = ['#10B981', '#F59E0B', '#EF4444']

const paymentFlow = [
  { month: 'Sep', inflow: 82000, outflow: 54000 },
  { month: 'Oct', inflow: 94000, outflow: 61000 },
  { month: 'Nov', inflow: 108000, outflow: 72000 },
  { month: 'Dec', inflow: 142000, outflow: 89000 },
  { month: 'Jan', inflow: 121000, outflow: 78000 },
  { month: 'Feb', inflow: 134000, outflow: 84000 },
]

const invoices = [
  { id: 'INV-0841', customer: 'Distribuidora Norte SA', amount: '$8,420', due: 'Mar 05', status: 'Pending', daysLeft: 10 },
  { id: 'INV-0840', customer: 'Tech Solutions LLC', amount: '$3,150', due: 'Feb 28', status: 'Overdue', daysLeft: -2 },
  { id: 'INV-0839', customer: 'Retail Express', amount: '$12,800', due: 'Mar 10', status: 'Pending', daysLeft: 15 },
  { id: 'INV-0838', customer: 'Casa Digital', amount: '$2,340', due: 'Feb 25', status: 'Paid', daysLeft: 2 },
  { id: 'INV-0837', customer: 'Global Trade Co', amount: '$19,200', due: 'Mar 02', status: 'Pending', daysLeft: 7 },
]

const aging = [
  { label: 'Current (0-30d)', value: '$84,200', count: 12, color: 'bg-emerald-500', textColor: 'text-emerald-600' },
  { label: '31-60 days', value: '$28,400', count: 5, color: 'bg-yellow-500', textColor: 'text-yellow-600' },
  { label: '61-90 days', value: '$11,800', count: 3, color: 'bg-amber-500', textColor: 'text-amber-600' },
  { label: '>90 days', value: '$6,200', count: 2, color: 'bg-red-500', textColor: 'text-red-600' },
]

const INV_BADGE = { Paid: 'badge-success', Pending: 'badge-warning', Overdue: 'badge-danger' }

export default function Accounting() {
  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Outstanding', value: '$130,600', icon: FileText, bg: 'bg-blue-50', color: 'text-blue-600' },
          { label: 'Collected (MTD)', value: '$134,000', icon: DollarSign, bg: 'bg-emerald-50', color: 'text-emerald-600' },
          { label: 'Overdue Amount', value: '$18,200', icon: Clock, bg: 'bg-red-50', color: 'text-red-600' },
          { label: 'Net Profit (MTD)', value: '$50,000', icon: TrendingUp, bg: 'bg-primary/10', color: 'text-primary' },
        ].map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="card hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={s.color} style={s.color === 'text-primary' ? { color: '#01A3A4' } : {}} />
              </div>
              <div className="text-2xl font-bold text-dark">{s.value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Invoice Status Donut */}
        <div className="card">
          <div className="section-title mb-1">Invoice Analytics</div>
          <div className="text-xs text-gray-400 mb-3">By payment status</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={invoicePie} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                {invoicePie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {invoicePie.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-600">{d.name}</span>
                </div>
                <span className="text-xs font-bold text-dark">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Flow */}
        <div className="card xl:col-span-2">
          <div className="section-title mb-1">Payment Flow</div>
          <div className="text-xs text-gray-400 mb-4">Cash inflow vs outflow (last 6 months)</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={paymentFlow}>
              <defs>
                <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, '']} />
              <Legend iconType="circle" iconSize={8} />
              <Area type="monotone" dataKey="inflow" name="Inflow" stroke="#10B981" strokeWidth={2.5} fill="url(#inflowGrad)" />
              <Area type="monotone" dataKey="outflow" name="Outflow" stroke="#EF4444" strokeWidth={2.5} fill="url(#outflowGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Aging Balance */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {aging.map(a => (
          <div key={a.label} className="card">
            <div className={`w-2.5 h-2.5 rounded-full ${a.color} mb-2`} />
            <div className={`text-xl font-bold ${a.textColor}`}>{a.value}</div>
            <div className="text-xs font-medium text-dark mt-0.5">{a.label}</div>
            <div className="text-xs text-gray-400">{a.count} invoices</div>
          </div>
        ))}
      </div>

      {/* Invoice Table */}
      <div className="card">
        <div className="section-title mb-4">Invoice Register</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Invoice', 'Customer', 'Amount', 'Due Date', 'Days Left', 'Status'].map(h => (
                  <th key={h} className="table-header text-left pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id} className="table-row cursor-pointer">
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-primary">{inv.id}</td>
                  <td className="py-3 pr-4 font-medium text-dark">{inv.customer}</td>
                  <td className="py-3 pr-4 font-semibold text-dark">{inv.amount}</td>
                  <td className="py-3 pr-4 text-gray-500 text-xs">{inv.due}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-bold ${inv.daysLeft < 0 ? 'text-red-500' : inv.daysLeft <= 7 ? 'text-amber-600' : 'text-gray-500'}`}>
                      {inv.daysLeft < 0 ? `${Math.abs(inv.daysLeft)}d overdue` : `${inv.daysLeft}d left`}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`badge ${INV_BADGE[inv.status]}`}>{inv.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

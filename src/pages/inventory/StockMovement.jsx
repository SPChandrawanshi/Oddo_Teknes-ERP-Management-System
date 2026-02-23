import { useState } from 'react'
import {
  Filter, Download, ArrowRightLeft, ArrowDown, ArrowUp,
  Plus, Search, TrendingUp, TrendingDown, RefreshCw
} from 'lucide-react'

const movements = [
  { id: 'MOV-0891', date: 'Feb 23, 2024', time: '10:45', type: 'Transfer', sku: 'PRD-001', name: 'Widget Pro X', qty: 50, from: 'WH-BUE-01', to: 'WH-COR-02', ref: 'SO-2020', user: 'Maria Garcia' },
  { id: 'MOV-0890', date: 'Feb 23, 2024', time: '09:12', type: 'Incoming', sku: 'PRD-002', name: 'Connector 3A', qty: 1200, from: 'Supplier ABC', to: 'WH-ROS-03', ref: 'PO-055', user: 'System' },
  { id: 'MOV-0889', date: 'Feb 22, 2024', time: '16:30', type: 'Outgoing', sku: 'PRD-007', name: 'HDMI Cable 4K', qty: 30, from: 'WH-BUE-01', to: 'Customer', ref: 'SO-2019', user: 'Carlos Ruiz' },
  { id: 'MOV-0888', date: 'Feb 22, 2024', time: '14:15', type: 'Adjustment', sku: 'PRD-003', name: 'Adapter USB-C', qty: -5, from: 'WH-COR-02', to: '—', ref: 'ADJ-012', user: 'Ana Lopez' },
  { id: 'MOV-0887', date: 'Feb 22, 2024', time: '11:00', type: 'Transfer', sku: 'PRD-005', name: 'Switch 8-Port', qty: 15, from: 'WH-SAL-05', to: 'WH-BUE-01', ref: 'INT-034', user: 'Pedro Sanchez' },
  { id: 'MOV-0886', date: 'Feb 21, 2024', time: '15:45', type: 'Incoming', sku: 'PRD-011', name: 'Ethernet Cat6', qty: 500, from: 'Supplier XYZ', to: 'WH-SAL-05', ref: 'PO-054', user: 'System' },
  { id: 'MOV-0885', date: 'Feb 21, 2024', time: '12:20', type: 'Return', sku: 'PRD-006', name: 'Router AC1200', qty: 2, from: 'Customer', to: 'WH-MZA-04', ref: 'RMA-031', user: 'Sofia Torres' },
  { id: 'MOV-0884', date: 'Feb 20, 2024', time: '09:00', type: 'Outgoing', sku: 'PRD-009', name: 'Power Strip 6-Out', qty: 25, from: 'WH-ROS-03', to: 'Customer', ref: 'SO-2018', user: 'Carlos Ruiz' },
]

const TYPE_CONFIG = {
  Transfer:   { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500',   icon: ArrowRightLeft, line: 'bg-blue-100' },
  Incoming:   { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500', icon: ArrowDown,       line: 'bg-emerald-100' },
  Outgoing:   { bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200',  dot: 'bg-amber-500',  icon: ArrowUp,         line: 'bg-amber-100' },
  Adjustment: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', dot: 'bg-violet-500', icon: RefreshCw,       line: 'bg-violet-100' },
  Return:     { bg: 'bg-red-50',    text: 'text-red-700',    border: 'border-red-200',    dot: 'bg-red-500',    icon: ArrowRightLeft,  line: 'bg-red-100' },
}

const TYPES = ['All', 'Transfer', 'Incoming', 'Outgoing', 'Adjustment', 'Return']

const STATS = [
  { type: 'All',        label: 'Total',     color: 'bg-gray-900',    text: 'text-white' },
  { type: 'Transfer',   label: 'Transfers', color: 'bg-blue-500',    text: 'text-white' },
  { type: 'Incoming',   label: 'Incoming',  color: 'bg-emerald-500', text: 'text-white' },
  { type: 'Outgoing',   label: 'Outgoing',  color: 'bg-amber-500',   text: 'text-white' },
  { type: 'Return',     label: 'Returns',   color: 'bg-red-500',     text: 'text-white' },
]

const groupByDate = (arr) => {
  const groups = {}
  arr.forEach(m => {
    if (!groups[m.date]) groups[m.date] = []
    groups[m.date].push(m)
  })
  return groups
}

export default function StockMovement() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = movements.filter(m => {
    const matchType = filter === 'All' || m.type === filter
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.sku.toLowerCase().includes(search.toLowerCase()) || m.id.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })
  const grouped = groupByDate(filtered)

  return (
    <div className="flex flex-col gap-5">

      {/* Stat Summary Strip */}
      <div className="grid grid-cols-5 gap-3">
        {STATS.map(s => {
          const count = s.type === 'All'
            ? movements.length
            : movements.filter(m => m.type === s.type).length
          const active = filter === s.type
          return (
            <button
              key={s.type}
              onClick={() => setFilter(s.type)}
              className={`rounded-2xl p-3 text-left transition-all duration-200 active:scale-95 ${
                active
                  ? `${s.color} ${s.text} shadow-lg -translate-y-0.5`
                  : 'bg-white border border-gray-100 hover:border-gray-200 hover:-translate-y-0.5'
              }`}
              style={{ boxShadow: active ? undefined : '0 2px 8px rgba(15,23,42,0.06)' }}
            >
              <div className={`text-2xl font-extrabold ${active ? s.text : 'text-dark'}`}>{count}</div>
              <div className={`text-xs font-medium mt-0.5 ${active ? 'text-white/80' : 'text-gray-400'}`}>{s.label}</div>
            </button>
          )
        })}
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.06)' }}>

        {/* Toolbar */}
        <div className="p-5 border-b border-gray-50 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <div className="text-base font-bold text-dark">Stock Movement Timeline</div>
            <div className="text-xs text-gray-400 mt-0.5">{filtered.length} movements — sorted by date</div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 w-44 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <Search size={13} className="text-gray-400 flex-shrink-0" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-xs w-full outline-none placeholder-gray-400"
                placeholder="Search SKU or name…"
              />
            </div>
            {/* Type Pills */}
            <div className="flex gap-1 flex-wrap">
              {TYPES.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                    filter === t
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-500 hover:border-primary hover:text-primary transition-all">
              <Download size={12} /> Export
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="p-5 flex flex-col gap-6">
          {Object.keys(grouped).length === 0 && (
            <div className="text-center py-12 text-gray-400 text-sm">No movements found.</div>
          )}
          {Object.entries(grouped).map(([date, items]) => (
            <div key={date}>
              {/* Date Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg whitespace-nowrap">{date}</span>
                <div className="flex-1 h-px bg-gradient-to-r from-gray-100 to-transparent" />
                <span className="text-xs text-gray-400 whitespace-nowrap">{items.length} movements</span>
              </div>

              {/* Movement Rows */}
              <div className="relative flex flex-col gap-3 pl-7">
                {/* Vertical timeline line */}
                <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-gray-200 to-transparent" />

                {items.map(m => {
                  const cfg = TYPE_CONFIG[m.type]
                  const Icon = cfg.icon
                  return (
                    <div key={m.id} className="relative group">
                      {/* Timeline dot */}
                      <div className={`absolute -left-7 top-5 w-2.5 h-2.5 rounded-full ${cfg.dot} ring-2 ring-white ring-offset-0 z-10`} />

                      {/* Card */}
                      <div className={`bg-white rounded-xl border transition-all duration-200 group-hover:shadow-md group-hover:border-[#227093] ${cfg.border}`}
                        style={{ boxShadow: '0 1px 4px rgba(15,23,42,0.04)' }}>
                        <div className="p-4">
                          {/* Top row */}
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <div className={`w-7 h-7 ${cfg.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                <Icon size={13} className={cfg.text} />
                              </div>
                              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${cfg.bg} ${cfg.text} ${cfg.border}`}>{m.type}</span>
                              <span className="font-mono text-xs text-gray-400">{m.id}</span>
                            </div>
                            <span className="text-xs text-gray-400 flex-shrink-0">{m.time}</span>
                          </div>

                          {/* Info Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="bg-gray-50 rounded-xl p-3">
                              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Product</div>
                              <div className="font-bold text-xs text-dark">{m.sku}</div>
                              <div className="text-xs text-gray-500 truncate">{m.name}</div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-3">
                              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Quantity</div>
                              <div className={`text-xl font-extrabold flex items-center gap-1 ${m.qty < 0 ? 'text-red-500' : 'text-dark'}`}>
                                {m.qty > 0
                                  ? <TrendingUp size={14} className="text-emerald-500" />
                                  : <TrendingDown size={14} className="text-red-500" />}
                                {m.qty > 0 ? `+${m.qty}` : m.qty}
                              </div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-3">
                              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">From → To</div>
                              <div className="text-xs font-bold text-dark">{m.from}</div>
                              <div className="text-xs text-gray-400">{m.to}</div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-3">
                              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Reference</div>
                              <div className="font-mono text-xs font-bold text-primary">{m.ref}</div>
                              <div className="text-xs text-gray-400">by {m.user}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

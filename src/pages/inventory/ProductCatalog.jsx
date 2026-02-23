import { useState } from 'react'
import { Search, Filter, Download, ChevronUp, ChevronDown, SlidersHorizontal } from 'lucide-react'

const products = [
  { sku: 'PRD-001', name: 'Widget Pro X', category: 'Electronics', cost: '$120.00', price: '$219.00', location: 'WH-BUE-01', qty: 842, reserved: 45, status: 'In Stock' },
  { sku: 'PRD-002', name: 'Connector 3A', category: 'Cables', cost: '$18.00', price: '$42.00', location: 'WH-ROS-03', qty: 2410, reserved: 200, status: 'In Stock' },
  { sku: 'PRD-003', name: 'Adapter USB-C', category: 'Accessories', cost: '$8.50', price: '$24.00', location: 'WH-COR-02', qty: 3, reserved: 0, status: 'Critical' },
  { sku: 'PRD-004', name: 'Cable Fiber 2m', category: 'Cables', cost: '$35.00', price: '$78.00', location: 'WH-BUE-01', qty: 20, reserved: 5, status: 'Low Stock' },
  { sku: 'PRD-005', name: 'Switch 8-Port', category: 'Hardware', cost: '$65.00', price: '$140.00', location: 'WH-SAL-05', qty: 156, reserved: 12, status: 'In Stock' },
  { sku: 'PRD-006', name: 'Router AC1200', category: 'Hardware', cost: '$48.00', price: '$120.00', location: 'WH-MZA-04', qty: 89, reserved: 8, status: 'In Stock' },
  { sku: 'PRD-007', name: 'HDMI Cable 4K', category: 'Cables', cost: '$12.00', price: '$35.00', location: 'WH-BUE-01', qty: 510, reserved: 30, status: 'In Stock' },
  { sku: 'PRD-008', name: 'USB Hub 7-Port', category: 'Accessories', cost: '$22.00', price: '$58.00', location: 'WH-COR-02', qty: 12, reserved: 0, status: 'Low Stock' },
  { sku: 'PRD-009', name: 'Power Strip 6-Out', category: 'Electronics', cost: '$14.00', price: '$38.00', location: 'WH-ROS-03', qty: 340, reserved: 25, status: 'In Stock' },
  { sku: 'PRD-010', name: 'Surge Protector', category: 'Electronics', cost: '$28.00', price: '$72.00', location: 'WH-BUE-01', qty: 0, reserved: 0, status: 'Out of Stock' },
  { sku: 'PRD-011', name: 'Ethernet Cat6', category: 'Cables', cost: '$5.00', price: '$14.00', location: 'WH-SAL-05', qty: 1820, reserved: 100, status: 'In Stock' },
  { sku: 'PRD-012', name: 'Wall Mount Kit', category: 'Tools', cost: '$9.00', price: '$25.00', location: 'WH-MZA-04', qty: 67, reserved: 0, status: 'In Stock' },
]

const STATUS_BADGE = {
  'In Stock': 'badge-success',
  'Low Stock': 'badge-warning',
  'Critical': 'badge-danger',
  'Out of Stock': 'bg-gray-100 text-gray-500 badge',
}

const categories = ['All', 'Electronics', 'Cables', 'Accessories', 'Hardware', 'Tools']

export default function ProductCatalog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortKey, setSortKey] = useState('sku')
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)
  const perPage = 8

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
    setPage(1)
  }

  const filtered = products.filter(p =>
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.includes(search))
  ).sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey]
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
  })

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(filtered.length / perPage)

  const SortIcon = ({ k }) => (
    sortKey === k
      ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)
      : <ChevronDown size={11} className="opacity-30" />
  )

  return (
    <div className="flex flex-col gap-6">
      {/* Summary row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Total SKUs', products.length, 'text-dark'],
          ['In Stock', products.filter(p => p.status === 'In Stock').length, 'text-emerald-600'],
          ['Low/Critical', products.filter(p => p.status !== 'In Stock' && p.status !== 'Out of Stock').length, 'text-amber-600'],
          ['Out of Stock', products.filter(p => p.status === 'Out of Stock').length, 'text-red-500'],
        ].map(([label, val, cls]) => (
          <div key={label} className="card text-center">
            <div className={`text-3xl font-extrabold ${cls}`}>{val}</div>
            <div className="text-xs text-gray-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 flex-1">
            <Search size={13} className="text-gray-400" />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} className="bg-transparent text-sm flex-1 outline-none placeholder-gray-400" placeholder="Search SKU or product name..." />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-primary hover:text-primary transition-all">
              <SlidersHorizontal size={13} /> Filters
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-primary hover:text-primary transition-all">
              <Download size={13} /> Export
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 flex-wrap mb-4">
          {categories.map(c => (
            <button key={c} onClick={() => { setCategory(c); setPage(1) }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${category === c ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              {c}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  ['sku', 'SKU'],
                  ['name', 'Product'],
                  ['category', 'Category'],
                  ['cost', 'Cost'],
                  ['price', 'Price'],
                  ['location', 'Location'],
                  ['qty', 'Qty'],
                  ['status', 'Status'],
                ].map(([key, label]) => (
                  <th key={key}
                    onClick={() => handleSort(key)}
                    className="table-header text-left pb-3 pr-4 cursor-pointer hover:text-primary transition-colors select-none">
                    <div className="flex items-center gap-1">
                      {label} <SortIcon k={key} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map(p => (
                <tr key={p.sku} className="table-row cursor-pointer hover:bg-primary/5 transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-primary">{p.sku}</td>
                  <td className="py-3 pr-4 font-medium text-dark max-w-[180px] truncate">{p.name}</td>
                  <td className="py-3 pr-4 text-gray-500 text-xs">{p.category}</td>
                  <td className="py-3 pr-4 text-gray-600">{p.cost}</td>
                  <td className="py-3 pr-4 font-semibold text-dark">{p.price}</td>
                  <td className="py-3 pr-4 text-gray-500 text-xs font-mono">{p.location}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-sm font-bold ${p.qty === 0 ? 'text-gray-400' : p.qty < 20 ? 'text-red-500' : 'text-dark'}`}>{p.qty}</span>
                    {p.reserved > 0 && <span className="text-xs text-gray-400 ml-1">({p.reserved}↗)</span>}
                  </td>
                  <td className="py-3">
                    <span className={STATUS_BADGE[p.status]}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
          <span className="text-xs text-gray-400">Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1 rounded-lg text-xs bg-gray-100 text-gray-500 hover:bg-gray-200 disabled:opacity-40 transition-all">Prev</button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${page === i + 1 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-3 py-1 rounded-lg text-xs bg-gray-100 text-gray-500 hover:bg-gray-200 disabled:opacity-40 transition-all">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

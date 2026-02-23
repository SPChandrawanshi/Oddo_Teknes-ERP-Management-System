import { useState } from 'react'
import {
  Hash, Calendar, Warehouse, Ship, Plus, Upload, DollarSign,
  Scissors, Info, ChevronDown
} from 'lucide-react'
import toast from 'react-hot-toast'

const batchItems = [
  { sku: 'PRD-001', name: 'Widget Pro X', units: 500, boxes: 25, cbm: 4.2, weight: '210 kg', status: 'Received', cost: '$60,000' },
  { sku: 'PRD-002', name: 'Connector 3A', units: 1200, boxes: 48, cbm: 2.8, weight: '144 kg', status: 'Processing', cost: '$21,600' },
  { sku: 'PRD-007', name: 'HDMI Cable 4K', units: 300, boxes: 12, cbm: 1.1, weight: '36 kg', status: 'Allocated', cost: '$3,600' },
  { sku: 'PRD-011', name: 'Ethernet Cat6', units: 2000, boxes: 40, cbm: 3.6, weight: '180 kg', status: 'Received', cost: '$10,000' },
  { sku: 'PRD-005', name: 'Switch 8-Port', units: 80, boxes: 8, cbm: 1.8, weight: '88 kg', status: 'Processing', cost: '$5,200' },
]

const ITEM_STATUS = {
  'Received': 'badge-success',
  'Processing': 'badge-warning',
  'Allocated': 'badge-info',
  'Partial': 'badge-danger',
}

export default function BatchOperations() {
  const [selected, setSelected] = useState([])

  const toggle = (sku) => setSelected(s => s.includes(sku) ? s.filter(x => x !== sku) : [...s, sku])
  const allSelected = selected.length === batchItems.length
  const toggleAll = () => setSelected(allSelected ? [] : batchItems.map(i => i.sku))

  const totalUnits = batchItems.reduce((a, b) => a + b.units, 0)
  const totalBoxes = batchItems.reduce((a, b) => a + b.boxes, 0)
  const totalCBM = batchItems.reduce((a, b) => a + b.cbm, 0).toFixed(1)
  const totalCost = '$100,400'

  return (
    <div className="flex flex-col gap-6">
      {/* Batch Header */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
            {[
              { label: 'Batch ID', value: 'BL-2024-0221', icon: Hash, mono: true },
              { label: 'BL Number', value: 'OOLU-89201445', icon: Ship, mono: true },
              { label: 'Arrival Date', value: 'Feb 26, 2024', icon: Calendar },
              { label: 'Warehouse', value: 'WH-BUE-01', icon: Warehouse },
            ].map(({ label, value, icon: Icon, mono }) => (
              <div key={label} className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Icon size={12} /> {label}
                </div>
                <div className={`text-sm font-bold text-dark ${mono ? 'font-mono' : ''}`}>{value}</div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2 flex-wrap lg:flex-nowrap">
            <button onClick={() => toast.success('Transfer initiated!')} className="btn-primary text-xs flex items-center gap-1.5">
              <Upload size={13} /> Transfer
            </button>
            <button onClick={() => toast.success('Cost allocation started!')} className="btn-outline text-xs flex items-center gap-1.5">
              <DollarSign size={13} /> Allocate Cost
            </button>
            <button onClick={() => toast.success('Partial extraction queued!')} className="btn-outline text-xs flex items-center gap-1.5">
              <Scissors size={13} /> Extract Partial
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Batch Table */}
        <div className="card xl:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Batch Contents</div>
              <div className="text-xs text-gray-400">{batchItems.length} SKUs in this batch</div>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-gray-300 rounded-xl text-xs text-gray-500 hover:border-primary hover:text-primary transition-all">
              <Plus size={12} /> Add Item
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 pr-4 w-8">
                    <input type="checkbox" checked={allSelected} onChange={toggleAll}
                      className="accent-primary rounded w-4 h-4" />
                  </th>
                  <th className="table-header text-left pb-3 pr-4">SKU</th>
                  <th className="table-header text-left pb-3 pr-4">Product</th>
                  <th className="table-header text-right pb-3 pr-4">Units</th>
                  <th className="table-header text-right pb-3 pr-4">Boxes</th>
                  <th className="table-header text-right pb-3 pr-4">CBM</th>
                  <th className="table-header text-right pb-3 pr-4 hidden md:table-cell">Unit Cost</th>
                  <th className="table-header text-center pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {batchItems.map(item => (
                  <tr key={item.sku} className={`table-row cursor-pointer ${selected.includes(item.sku) ? 'bg-primary/5' : ''}`}
                    onClick={() => toggle(item.sku)}>
                    <td className="py-3.5 pr-4">
                      <input type="checkbox" checked={selected.includes(item.sku)} onChange={() => toggle(item.sku)}
                        className="accent-primary rounded w-4 h-4" onClick={e => e.stopPropagation()} />
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="font-mono text-xs font-semibold text-primary">{item.sku}</span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-dark">{item.name}</td>
                    <td className="py-3.5 pr-4 text-right font-semibold text-dark">{item.units.toLocaleString()}</td>
                    <td className="py-3.5 pr-4 text-right text-gray-600">{item.boxes}</td>
                    <td className="py-3.5 pr-4 text-right text-gray-600">{item.cbm}</td>
                    <td className="py-3.5 pr-4 text-right hidden md:table-cell text-gray-600">{item.cost}</td>
                    <td className="py-3.5 text-center">
                      <span className={`badge ${ITEM_STATUS[item.status]}`}>{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Selection action bar */}
          {selected.length > 0 && (
            <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-xl flex items-center gap-3">
              <Info size={14} className="text-primary flex-shrink-0" />
              <span className="text-xs text-primary font-medium flex-1">{selected.length} item(s) selected</span>
              <button onClick={() => toast.success(`Transferring ${selected.length} items!`)} className="btn-primary text-xs py-1.5">Transfer Selected</button>
              <button onClick={() => setSelected([])} className="btn-ghost text-xs py-1.5">Clear</button>
            </div>
          )}
        </div>

        {/* Summary Panel */}
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="section-title mb-4">Batch Summary</div>
            <div className="flex flex-col gap-3">
              {[
                ['Total Units', totalUnits.toLocaleString(), 'text-dark'],
                ['Total Boxes', totalBoxes, 'text-dark'],
                ['Total CBM', `${totalCBM} m³`, 'text-dark'],
                ['Total Weight', '658 kg', 'text-dark'],
                ['Total Cost', totalCost, 'text-primary font-bold'],
              ].map(([label, val, cls]) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xs text-gray-500">{label}</span>
                  <span className={`text-sm font-semibold ${cls}`}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="section-title mb-3">Cost Allocation</div>
            <div className="flex flex-col gap-2">
              {[
                ['Freight', '$8,200', 'bg-blue-500'],
                ['Customs', '$3,400', 'bg-amber-500'],
                ['Storage', '$1,800', 'bg-purple-500'],
                ['Handling', '$620', 'bg-emerald-500'],
              ].map(([label, val, color]) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${color} flex-shrink-0`} />
                  <span className="text-xs text-gray-500 flex-1">{label}</span>
                  <span className="text-xs font-semibold text-dark">{val}</span>
                </div>
              ))}
              <div className="border-t border-gray-100 pt-2 flex justify-between mt-1">
                <span className="text-xs font-semibold text-gray-600">Total Landed</span>
                <span className="text-sm font-bold text-primary">$114,420</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="section-title mb-3">Batch Status</div>
            <div className="flex flex-col gap-2">
              {[
                ['Received', 2, 'bg-emerald-500'],
                ['Processing', 2, 'bg-amber-500'],
                ['Allocated', 1, 'bg-blue-500'],
              ].map(([label, count, color]) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${color}`} />
                    <span className="text-xs text-gray-500">{label}</span>
                  </div>
                  <span className="text-xs font-bold text-dark">{count} SKUs</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

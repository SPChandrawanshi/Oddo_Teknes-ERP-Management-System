import { useState } from 'react'
import { RotateCcw, Search, ClipboardCheck, DollarSign, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

const STAGES = ['Received', 'Inspecting', 'Approved', 'Refunded']

const initialReturns = {
  Received: [
    { id: 'RMA-0038', customer: 'Distribuidora Norte SA', sku: 'PRD-001', name: 'Widget Pro X', qty: 2, reason: 'Defective', date: 'Feb 23', value: '$240' },
    { id: 'RMA-0037', customer: 'Tech Solutions LLC', sku: 'PRD-007', name: 'HDMI Cable 4K', qty: 5, reason: 'Wrong item', date: 'Feb 22', value: '$175' },
  ],
  Inspecting: [
    { id: 'RMA-0036', customer: 'Retail Express', sku: 'PRD-005', name: 'Switch 8-Port', qty: 1, reason: 'Not working', date: 'Feb 21', value: '$140' },
    { id: 'RMA-0035', customer: 'Casa Digital', sku: 'PRD-006', name: 'Router AC1200', qty: 3, reason: 'Damaged', date: 'Feb 20', value: '$360' },
  ],
  Approved: [
    { id: 'RMA-0034', customer: 'ComercioMax', sku: 'PRD-002', name: 'Connector 3A', qty: 8, reason: 'Excess stock', date: 'Feb 19', value: '$336' },
  ],
  Refunded: [
    { id: 'RMA-0033', customer: 'Global Trade Co', sku: 'PRD-009', name: 'Power Strip', qty: 2, reason: 'Defective', date: 'Feb 18', value: '$76' },
    { id: 'RMA-0032', customer: 'Electro Mundo', sku: 'PRD-011', name: 'Ethernet Cat6', qty: 10, reason: 'Wrong item', date: 'Feb 17', value: '$140' },
  ],
}

const STAGE_STYLES = {
  Received: { header: 'bg-blue-50 border-blue-200 text-blue-700', dot: 'bg-blue-500' },
  Inspecting: { header: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' },
  Approved: { header: 'bg-purple-50 border-purple-200 text-purple-700', dot: 'bg-purple-500' },
  Refunded: { header: 'bg-emerald-50 border-emerald-200 text-emerald-700', dot: 'bg-emerald-500' },
}

const REASON_COLORS = {
  'Defective': 'badge-danger',
  'Wrong item': 'badge-warning',
  'Damaged': 'badge-danger',
  'Not working': 'badge-warning',
  'Excess stock': 'badge-info',
}

export default function ReturnsPipeline() {
  const [items, setItems] = useState(initialReturns)
  const [noteOpen, setNoteOpen] = useState(null)
  const [note, setNote] = useState('')

  const advance = (fromStage, id) => {
    const fromIdx = STAGES.indexOf(fromStage)
    if (fromIdx >= STAGES.length - 1) return
    const toStage = STAGES[fromIdx + 1]
    setItems(prev => {
      const card = prev[fromStage].find(c => c.id === id)
      return {
        ...prev,
        [fromStage]: prev[fromStage].filter(c => c.id !== id),
        [toStage]: [...prev[toStage], card],
      }
    })
    toast.success(`${id} moved to ${toStage}!`)
  }

  const totalValue = Object.values(items).flat().reduce((acc, item) => acc + parseFloat(item.value.replace('$', '').replace(',', '')), 0)

  return (
    <div className="flex flex-col gap-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Total Returns', Object.values(items).flat().length, RotateCcw, 'bg-blue-50', 'text-blue-600'],
          ['Pending Inspection', items.Inspecting.length, Search, 'bg-amber-50', 'text-amber-600'],
          ['Approved', items.Approved.length, ClipboardCheck, 'bg-purple-50', 'text-purple-600'],
          ['Total Value', `$${totalValue.toLocaleString()}`, DollarSign, 'bg-emerald-50', 'text-emerald-600'],
        ].map(([label, value, Icon, bg, color]) => (
          <div key={label} className="card">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-dark">{value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Pipeline Kanban */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAGES.map(stage => {
          const style = STAGE_STYLES[stage]
          return (
            <div key={stage}>
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border mb-3 ${style.header}`}>
                <div className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                <span className="text-xs font-bold flex-1">{stage}</span>
                <span className="text-xs font-bold">{items[stage].length}</span>
              </div>

              <div className="flex flex-col gap-2 min-h-[280px]">
                {items[stage].map(item => (
                  <div key={item.id} className="kanban-card">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-mono text-xs font-bold text-primary">{item.id}</div>
                        <div className="text-[10px] text-gray-400">{item.date}</div>
                      </div>
                      <span className="text-sm font-bold text-dark">{item.value}</span>
                    </div>
                    <div className="text-xs font-semibold text-dark mb-0.5">{item.name}</div>
                    <div className="text-xs text-gray-400 mb-2">{item.customer} • Qty: {item.qty}</div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`badge ${REASON_COLORS[item.reason]}`}>{item.reason}</span>
                      <button onClick={() => setNoteOpen(noteOpen === item.id ? null : item.id)}
                        className="text-[10px] text-gray-400 hover:text-primary transition-colors flex items-center gap-0.5">
                        <FileText size={10} /> Notes
                      </button>
                    </div>
                    {noteOpen === item.id && (
                      <div className="mb-2">
                        <textarea
                          value={note}
                          onChange={e => setNote(e.target.value)}
                          placeholder="Add inspection notes..."
                          className="w-full text-xs p-2 border border-gray-200 rounded-lg resize-none outline-none focus:border-primary"
                          rows={2}
                        />
                      </div>
                    )}
                    {STAGES.indexOf(stage) < STAGES.length - 1 && (
                      <button onClick={() => advance(stage, item.id)}
                        className="w-full py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-semibold hover:bg-primary/20 transition-all">
                        → Move to {STAGES[STAGES.indexOf(stage) + 1]}
                      </button>
                    )}
                    {stage === 'Refunded' && (
                      <div className="w-full py-1.5 rounded-lg bg-emerald-100 text-emerald-700 text-[10px] font-semibold text-center">
                        ✓ Completed
                      </div>
                    )}
                  </div>
                ))}
                {items[stage].length === 0 && (
                  <div className="flex-1 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-xs text-gray-400 py-8">
                    No returns
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

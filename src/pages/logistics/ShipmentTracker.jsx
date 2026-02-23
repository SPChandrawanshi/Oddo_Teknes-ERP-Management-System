import { useState } from 'react'
import {
  Ship, Anchor, Building2, Warehouse, MoveRight,
  MoreHorizontal, AlertTriangle, Clock, Package,
  MapPin, Calendar, Weight, ChevronRight, Plus, Filter, Download
} from 'lucide-react'
import toast from 'react-hot-toast'

const STAGES = ['container', 'port', 'fiscal', 'warehouse']

const STAGE_CONFIG = {
  container: {
    label: 'Container',
    sublabel: 'In Transit',
    icon: Ship,
    color: '#3B82F6',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-200',
    gradient: 'from-blue-500 to-blue-600',
    dot: 'bg-blue-500',
  },
  port: {
    label: 'At Port',
    sublabel: 'Awaiting Clearance',
    icon: Anchor,
    color: '#F59E0B',
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    border: 'border-amber-200',
    gradient: 'from-amber-500 to-amber-600',
    dot: 'bg-amber-500',
  },
  fiscal: {
    label: 'Fiscal / Customs',
    sublabel: 'Under Review',
    icon: Building2,
    color: '#8B5CF6',
    bg: 'bg-violet-50',
    text: 'text-violet-600',
    border: 'border-violet-200',
    gradient: 'from-violet-500 to-violet-600',
    dot: 'bg-violet-500',
  },
  warehouse: {
    label: 'Warehouse',
    sublabel: 'Received',
    icon: Warehouse,
    color: '#10B981',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
    gradient: 'from-emerald-500 to-emerald-600',
    dot: 'bg-emerald-500',
  },
}

const initialCards = {
  container: [
    { id: 'CONT-6654', origin: 'Hong Kong', dest: 'Buenos Aires', vessel: 'MSC Gülsün', eta: 'Mar 05', weight: '14.2t', items: 3, urgent: false, progress: 35 },
    { id: 'CONT-5512', origin: 'Miami', dest: 'Buenos Aires', vessel: 'CMA CGM', eta: 'Mar 10', weight: '8.8t', items: 5, urgent: true, progress: 20 },
  ],
  port: [
    { id: 'CONT-7742', origin: 'Rotterdam', dest: 'Buenos Aires', vessel: 'MSC Oscar', eta: 'Feb 24', weight: '22.1t', items: 8, urgent: true, progress: 60 },
    { id: 'CONT-9103', origin: 'Miami', dest: 'Buenos Aires', vessel: 'COSCO', eta: 'Feb 25', weight: '11.4t', items: 4, urgent: false, progress: 55 },
  ],
  fiscal: [
    { id: 'CONT-8821', origin: 'Shanghai', dest: 'Buenos Aires', vessel: 'Ever Given', eta: 'Feb 26', weight: '18.6t', items: 5, urgent: false, progress: 78 },
  ],
  warehouse: [
    { id: 'CONT-4431', origin: 'Guangzhou', dest: 'Buenos Aires', vessel: 'OOCL', eta: 'Feb 20', weight: '9.2t', items: 12, urgent: false, progress: 100 },
    { id: 'CONT-3892', origin: 'Seoul', dest: 'Buenos Aires', vessel: 'HMM', eta: 'Feb 18', weight: '16.8t', items: 7, urgent: false, progress: 100 },
  ],
}

function ContainerCard({ card, stage, onAdvance }) {
  const stageIdx = STAGES.indexOf(stage)
  const nextStage = STAGES[stageIdx + 1]
  const nextConfig = nextStage ? STAGE_CONFIG[nextStage] : null
  const config = STAGE_CONFIG[stage]

  return (
    <div className={`bg-white rounded-2xl border transition-all duration-200 hover:shadow-lg group ${card.urgent ? 'border-red-200' : 'border-gray-100'}`}
      style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.06)' }}>

      {/* Card Top Bar */}
      <div className={`h-1 rounded-t-2xl bg-gradient-to-r ${config.gradient}`} />

      <div className="p-4">
        {/* Header Row */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-dark">{card.id}</span>
              {card.urgent && (
                <span className="flex items-center gap-0.5 text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-full">
                  <AlertTriangle size={9} /> URGENT
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-400">
              <MapPin size={10} />
              <span>{card.origin} → {card.dest}</span>
            </div>
          </div>
          <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-gray-100 text-gray-400 transition-all">
            <MoreHorizontal size={14} />
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-gray-50 rounded-xl p-2 text-center">
            <div className="text-[10px] text-gray-400 mb-0.5">Vessel</div>
            <div className="text-[11px] font-semibold text-dark leading-tight truncate">{card.vessel}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-2 text-center">
            <div className="text-[10px] text-gray-400 mb-0.5">ETA</div>
            <div className="text-[11px] font-semibold text-dark">{card.eta}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-2 text-center">
            <div className="text-[10px] text-gray-400 mb-0.5">SKUs</div>
            <div className="text-[11px] font-semibold text-dark">{card.items}</div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-[10px] text-gray-400 mb-1">
            <span>Transit progress</span>
            <span className="font-semibold" style={{ color: config.color }}>{card.progress}%</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${card.progress}%`, backgroundColor: config.color }} />
          </div>
        </div>

        {/* Weight badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-[11px] text-gray-400">
            <Weight size={10} />
            <span>{card.weight}</span>
          </div>
          <div className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${config.bg} ${config.text}`}>
            {config.sublabel}
          </div>
        </div>

        {/* Action Button */}
        {nextConfig ? (
          <button
            onClick={() => onAdvance(stage, card.id)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:opacity-90 active:scale-95 text-white"
            style={{ backgroundColor: nextConfig.color }}
          >
            <nextConfig.icon size={12} />
            Move to {nextConfig.label}
            <ChevronRight size={11} />
          </button>
        ) : (
          <button
            onClick={() => toast.success('Batch created!')}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white transition-all duration-200 active:scale-95"
          >
            <Package size={12} /> Create Batch Entry
          </button>
        )}
      </div>
    </div>
  )
}

export default function ShipmentTracker() {
  const [cards, setCards] = useState(initialCards)

  const advance = (fromStage, cardId) => {
    const fromIdx = STAGES.indexOf(fromStage)
    if (fromIdx >= STAGES.length - 1) return
    const toStage = STAGES[fromIdx + 1]
    setCards(prev => {
      const card = { ...prev[fromStage].find(c => c.id === cardId), progress: Math.min(100, (fromIdx + 2) * 25) }
      return {
        ...prev,
        [fromStage]: prev[fromStage].filter(c => c.id !== cardId),
        [toStage]: [...prev[toStage], card],
      }
    })
    const cfg = STAGE_CONFIG[toStage]
    toast.success(`${cardId} moved to ${cfg.label}!`)
  }

  const total = Object.values(cards).flat().length
  const urgent = Object.values(cards).flat().filter(c => c.urgent).length

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-dark">Shipment Tracker</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            <span className="font-semibold text-dark">{total}</span> active containers
            {urgent > 0 && <span className="ml-2 text-red-500 font-semibold">• {urgent} urgent</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-500 hover:border-primary hover:text-primary transition-all">
            <Filter size={14} /> Filter
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-500 hover:border-primary hover:text-primary transition-all">
            <Download size={14} /> Export
          </button>
          <button onClick={() => toast.success('New container added!')}
            className="btn-primary text-sm flex items-center gap-1.5">
            <Plus size={14} /> Add Container
          </button>
        </div>
      </div>

      {/* Pipeline Summary Bar */}
      <div className="card p-0 overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          {STAGES.map((stage, i) => {
            const cfg = STAGE_CONFIG[stage]
            const Icon = cfg.icon
            const count = cards[stage].length
            return (
              <div key={stage} className="p-5 relative group cursor-pointer hover:bg-gray-50 transition-colors">
                {/* Top color accent */}
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t bg-gradient-to-r opacity-60"
                  style={{ background: `linear-gradient(to right, ${cfg.color}, ${cfg.color}80)` }} />

                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 ${cfg.bg} rounded-xl flex items-center justify-center`}>
                    <Icon size={16} style={{ color: cfg.color }} />
                  </div>
                  {i < STAGES.length - 1 && (
                    <ChevronRight size={14} className="text-gray-300" />
                  )}
                </div>
                <div className="text-3xl font-extrabold text-dark mb-0.5">{count}</div>
                <div className="text-sm font-semibold text-gray-600">{cfg.label}</div>
                <div className="text-xs text-gray-400">{cfg.sublabel}</div>

                {/* Mini progress dots */}
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: Math.max(count, 0) }).map((_, j) => (
                    <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.color }} />
                  ))}
                  {count === 0 && <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAGES.map(stage => {
          const cfg = STAGE_CONFIG[stage]
          const Icon = cfg.icon
          return (
            <div key={stage} className="flex flex-col gap-3">
              {/* Column Header */}
              <div className="flex items-center gap-2.5 px-1">
                <div className={`w-7 h-7 ${cfg.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon size={13} style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-dark leading-none">{cfg.label}</div>
                  <div className="text-xs text-gray-400">{cfg.sublabel}</div>
                </div>
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: cfg.color }}>
                  {cards[stage].length}
                </span>
              </div>

              {/* Divider */}
              <div className="h-0.5 rounded-full" style={{ backgroundColor: cfg.color + '30' }} />

              {/* Cards */}
              <div className="flex flex-col gap-3 min-h-[300px]">
                {cards[stage].map(card => (
                  <ContainerCard
                    key={card.id}
                    card={card}
                    stage={stage}
                    onAdvance={advance}
                  />
                ))}

                {cards[stage].length === 0 && (
                  <div className="flex-1 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 py-10 text-center"
                    style={{ borderColor: cfg.color + '40' }}>
                    <div className={`w-10 h-10 ${cfg.bg} rounded-xl flex items-center justify-center`}>
                      <Icon size={18} style={{ color: cfg.color }} />
                    </div>
                    <div className="text-xs font-medium text-gray-400">No containers here</div>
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

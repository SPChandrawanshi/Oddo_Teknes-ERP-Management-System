import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Store, RefreshCw, Webhook, Package, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const analyticsData = [
  { day: 'Mon', orders: 28, revenue: 4200 }, { day: 'Tue', orders: 35, revenue: 5100 },
  { day: 'Wed', orders: 22, revenue: 3300 }, { day: 'Thu', orders: 41, revenue: 6800 },
  { day: 'Fri', orders: 38, revenue: 6200 }, { day: 'Sat', orders: 31, revenue: 5000 }, { day: 'Sun', orders: 14, revenue: 2100 },
]

const syncQueue = [
  { sku: 'PRD-001', name: 'Widget Pro X', wooId: 'WC-4821', status: 'Synced', updated: '2m ago' },
  { sku: 'PRD-002', name: 'Connector 3A', wooId: 'WC-4820', status: 'Pending', updated: '5m ago' },
  { sku: 'PRD-007', name: 'HDMI Cable 4K', wooId: 'WC-4819', status: 'Failed', updated: '8m ago' },
  { sku: 'PRD-005', name: 'Switch 8-Port', wooId: 'WC-4818', status: 'Synced', updated: '12m ago' },
  { sku: 'PRD-009', name: 'Power Strip 6-Out', wooId: 'WC-4817', status: 'Pending', updated: '15m ago' },
]

const webhookLogs = [
  { event: 'order.created', payload: 'Order #5521 received', time: '10:47:12', status: 'delivered' },
  { event: 'order.updated', payload: 'Status changed to processing', time: '10:45:03', status: 'delivered' },
  { event: 'product.updated', payload: 'SKU PRD-002 stock update', time: '10:30:21', status: 'failed' },
  { event: 'payment.success', payload: 'Payment confirmed #5520', time: '10:12:44', status: 'delivered' },
  { event: 'order.created', payload: 'Order #5519 received', time: '09:55:18', status: 'delivered' },
]

const SYNC_BADGE = { Synced: 'badge-success', Pending: 'badge-warning', Failed: 'badge-danger' }
const WH_BADGE = { delivered: 'text-emerald-500', failed: 'text-red-500' }

export default function WooCommerce() {
  const [retrying, setRetrying] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #7F54B3 0%, #9C59D1 100%)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white">WooCommerce</h2>
            <p className="text-sm text-purple-200 mt-0.5">tienda.oddoteknes.com • Store Integration</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => { setRetrying(true); setTimeout(() => { setRetrying(false); toast.success('Sync complete!') }, 2000) }}
              className="flex items-center gap-1.5 bg-white text-purple-700 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-purple-50 transition-all">
              <RefreshCw size={13} className={retrying ? 'animate-spin' : ''} /> {retrying ? 'Syncing...' : 'Sync Store'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Store Products', value: '312', color: 'bg-purple-50 text-purple-600' },
          { label: 'Orders (7d)', value: '209', color: 'bg-blue-50 text-blue-600' },
          { label: 'Revenue (7d)', value: '$32,700', color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Pending Sync', value: '7', color: 'bg-amber-50 text-amber-600' },
        ].map(s => (
          <div key={s.label} className={`card hover:shadow-card-hover transition-all cursor-pointer border-l-4 ${s.color.includes('purple') ? 'border-l-purple-500' : s.color.includes('blue') ? 'border-l-blue-500' : s.color.includes('emerald') ? 'border-l-emerald-500' : 'border-l-amber-500'}`}>
            <div className={`text-2xl font-bold ${s.color.split(' ')[1]}`}>{s.value}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Analytics Chart + Sync Queue */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card">
          <div className="section-title mb-1">Store Analytics</div>
          <div className="text-xs text-gray-400 mb-4">Orders & revenue this week</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(1)}k`} />
              <Tooltip />
              <Line yAxisId="left" type="monotone" dataKey="orders" name="Orders" stroke="#7F54B3" strokeWidth={2.5} dot={false} />
              <Line yAxisId="right" type="monotone" dataKey="revenue" name="Revenue $" stroke="#01A3A4" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Product Sync Queue</div>
              <div className="text-xs text-gray-400">Pending: {syncQueue.filter(s => s.status === 'Pending').length} · Failed: {syncQueue.filter(s => s.status === 'Failed').length}</div>
            </div>
            <button onClick={() => toast.success('Retrying failed syncs...')}
              className="text-xs text-primary border border-primary/30 px-3 py-1.5 rounded-lg hover:bg-primary/5 transition-all">
              Retry Failed
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {syncQueue.map(item => (
              <div key={item.sku} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-xs">
                <Package size={13} className="text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-dark truncate">{item.name}</div>
                  <div className="text-gray-400 font-mono">{item.wooId} • {item.updated}</div>
                </div>
                <span className={`badge ${SYNC_BADGE[item.status]}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Webhook Logs */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Webhook size={16} className="text-purple-500" />
          <div className="section-title">Webhook Logs</div>
          <div className="flex items-center gap-1 ml-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse-slow" />
            <span className="text-xs text-emerald-600">Live</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-header text-left pb-2 pr-4">Event</th>
                <th className="table-header text-left pb-2 pr-4 hidden sm:table-cell">Payload</th>
                <th className="table-header text-left pb-2 pr-4">Time</th>
                <th className="table-header text-left pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {webhookLogs.map((log, i) => (
                <tr key={i} className="table-row">
                  <td className="py-2.5 pr-4">
                    <code className="text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded text-[10px] font-mono">{log.event}</code>
                  </td>
                  <td className="py-2.5 pr-4 text-gray-500 hidden sm:table-cell">{log.payload}</td>
                  <td className="py-2.5 pr-4 font-mono text-gray-400">{log.time}</td>
                  <td className="py-2.5">
                    <div className="flex items-center gap-1">
                      {log.status === 'delivered' ? <CheckCircle2 size={12} className={WH_BADGE[log.status]} /> : <AlertTriangle size={12} className={WH_BADGE[log.status]} />}
                      <span className={`${WH_BADGE[log.status]} font-medium`}>{log.status}</span>
                    </div>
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

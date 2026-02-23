import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'
import { Package, Truck, Activity, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'

const fbaFbmData = [
  { name: 'FBA', value: 68 },
  { name: 'FBM', value: 32 },
]
const COLORS = ['#FF9900', '#01A3A4']

const performanceData = [
  { month: 'Oct', fba: 32000, fbm: 14000 },
  { month: 'Nov', fba: 38000, fbm: 18000 },
  { month: 'Dec', fba: 52000, fbm: 24000 },
  { month: 'Jan', fba: 44000, fbm: 19000 },
  { month: 'Feb', fba: 49000, fbm: 22000 },
]

const apiHealth = [
  { endpoint: 'Orders API', status: 'healthy', latency: '120ms', calls: 1842 },
  { endpoint: 'Inventory API', status: 'healthy', latency: '95ms', calls: 623 },
  { endpoint: 'Product API', status: 'degraded', latency: '840ms', calls: 201 },
  { endpoint: 'Reports API', status: 'healthy', latency: '180ms', calls: 88 },
]

const fulfillmentStats = [
  { label: 'FBA Units', value: '8,420', sub: 'At Amazon FC' },
  { label: 'FBM Pending', value: '142', sub: 'Self-fulfilled' },
  { label: 'IPI Score', value: '512', sub: 'Good standing' },
  { label: 'ACOS', value: '18.4%', sub: 'Campaigns' },
]

export default function Amazon() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #131921 0%, #232F3E 100%)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white">Amazon Seller Central</h2>
            <p className="text-sm text-gray-400 mt-0.5">FBA + FBM Unified Management</p>
          </div>
          <button onClick={() => toast.success('Syncing Amazon data...')}
            className="flex items-center gap-1.5 bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-orange-600 transition-all">
            <RefreshCw size={13} /> Sync Now
          </button>
        </div>
      </div>

      {/* Fulfillment Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {fulfillmentStats.map(s => (
          <div key={s.label} className="card hover:shadow-card-hover transition-all cursor-pointer">
            <div className="text-2xl font-bold text-dark">{s.value}</div>
            <div className="text-sm font-medium text-dark mt-0.5">{s.label}</div>
            <div className="text-xs text-gray-400">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* FBA vs FBM */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="card">
          <div className="section-title mb-1">FBA vs FBM Split</div>
          <div className="text-xs text-gray-400 mb-3">Order fulfillment method</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={fbaFbmData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {fbaFbmData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2">
            {fbaFbmData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-gray-600">{d.name}: <strong>{d.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>

        <div className="card xl:col-span-2">
          <div className="section-title mb-1">FBA vs FBM Revenue</div>
          <div className="text-xs text-gray-400 mb-4">Monthly comparison</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={performanceData} barSize={18} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, '']} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="fba" name="FBA" fill="#FF9900" radius={[4, 4, 0, 0]} />
              <Bar dataKey="fbm" name="FBM" fill="#01A3A4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fulfillment Panel + API Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <div className="section-title mb-4">Fulfillment Center Panel</div>
          <div className="flex flex-col gap-3">
            {[
              { fc: 'PHX7 — Phoenix, AZ', units: 3840, status: 'Active', cap: 78 },
              { fc: 'LGB8 — Los Angeles, CA', units: 2110, status: 'Active', cap: 62 },
              { fc: 'MDW6 — Chicago, IL', units: 1280, status: 'Active', cap: 45 },
              { fc: 'BOS7 — Boston, MA', units: 1190, status: 'Restricted', cap: 91 },
            ].map(fc => (
              <div key={fc.fc} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <div className="text-xs font-semibold text-dark">{fc.fc}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{fc.units.toLocaleString()} units</div>
                </div>
                <div className="w-24">
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${fc.cap > 85 ? 'bg-red-500' : 'bg-primary'} rounded-full`} style={{ width: `${fc.cap}%` }} />
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5 text-right">{fc.cap}% full</div>
                </div>
                <span className={`badge ${fc.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{fc.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title mb-4">API Health Status</div>
          <div className="flex flex-col gap-3">
            {apiHealth.map(api => (
              <div key={api.endpoint} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${api.status === 'healthy' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse-slow`} />
                <div className="flex-1">
                  <div className="text-xs font-semibold text-dark">{api.endpoint}</div>
                  <div className="text-xs text-gray-400">{api.calls.toLocaleString()} calls/day</div>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-bold ${api.status === 'healthy' ? 'text-emerald-600' : 'text-amber-600'}`}>{api.status}</div>
                  <div className="text-xs text-gray-400">{api.latency}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

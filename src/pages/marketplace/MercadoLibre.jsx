import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { RefreshCw, Key, Activity, CheckCircle2, AlertTriangle, TrendingUp, ShoppingCart, Star } from 'lucide-react'
import toast from 'react-hot-toast'

const syncTimeline = [
  { time: '10:45', orders: 12, type: 'success' },
  { time: '10:15', orders: 8, type: 'success' },
  { time: '09:45', orders: 3, type: 'error' },
  { time: '09:15', orders: 15, type: 'success' },
  { time: '08:45', orders: 11, type: 'success' },
  { time: '08:15', orders: 0, type: 'error' },
]

const revenueData = [
  { day: 'Mon', revenue: 8200 }, { day: 'Tue', revenue: 9100 },
  { day: 'Wed', revenue: 7800 }, { day: 'Thu', revenue: 11200 },
  { day: 'Fri', revenue: 13400 }, { day: 'Sat', revenue: 10800 }, { day: 'Sun', revenue: 5600 },
]

const listings = [
  { id: 'MLA-9841232', name: 'Widget Pro X', health: 94, views: 1240, sold: 88 },
  { id: 'MLA-7823491', name: 'Connector 3A', health: 78, views: 892, sold: 42 },
  { id: 'MLA-6712384', name: 'HDMI Cable 4K', health: 55, views: 344, sold: 19 },
  { id: 'MLA-5923847', name: 'USB Hub 7-Port', health: 88, views: 720, sold: 63 },
]

const healthColor = (h) => h >= 80 ? 'text-emerald-600 bg-emerald-100' : h >= 60 ? 'text-amber-600 bg-amber-100' : 'text-red-600 bg-red-100'
const healthBar = (h) => h >= 80 ? 'bg-emerald-500' : h >= 60 ? 'bg-amber-500' : 'bg-red-500'

export default function MercadoLibre() {
  const [tokenStatus, setTokenStatus] = useState('valid')

  return (
    <div className="flex flex-col gap-6">
      {/* Header branding */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #FFE600 0%, #FFA500 100%)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">Mercado Libre</h2>
            <p className="text-sm text-gray-700 mt-0.5">Argentina Marketplace — Seller Central</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => toast.success('Sync started!')}
              className="flex items-center gap-1.5 bg-gray-900 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-gray-700 transition-all">
              <RefreshCw size={13} /> Force Sync
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Listings', value: '148', icon: Activity, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Orders Today', value: '49', icon: ShoppingCart, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Revenue MTD', value: '$68,400', icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/10' },
          { label: 'Avg. Rating', value: '4.8 ★', icon: Star, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="card hover:shadow-card-hover hover:-translate-y-0.5 transition-all cursor-pointer">
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={18} className={s.color} style={s.color === 'text-primary' ? { color: '#01A3A4' } : {}} />
              </div>
              <div className="text-2xl font-bold text-dark">{s.value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="card xl:col-span-2">
          <div className="section-title mb-1">Revenue This Week</div>
          <div className="text-xs text-gray-400 mb-4">Daily Mercado Libre sales</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="mlGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFE600" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#FFE600" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#FFA500" strokeWidth={2.5} fill="url(#mlGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Token Status + Sync */}
        <div className="flex flex-col gap-4">
          {/* Token Card */}
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <Key size={16} className="text-gray-400" />
              <div className="section-title">API Token Status</div>
            </div>
            <div className={`flex items-center gap-2 p-3 rounded-xl mb-3 ${tokenStatus === 'valid' ? 'bg-emerald-50 border border-emerald-100' : 'bg-red-50 border border-red-100'}`}>
              {tokenStatus === 'valid'
                ? <><CheckCircle2 size={16} className="text-emerald-500" /><span className="text-sm font-semibold text-emerald-700">Token Valid</span></>
                : <><AlertTriangle size={16} className="text-red-500" /><span className="text-sm font-semibold text-red-700">Token Expired</span></>
              }
            </div>
            <div className="text-xs text-gray-400 space-y-1">
              <div>Expires: <span className="font-medium text-dark">Mar 15, 2024</span></div>
              <div>Seller ID: <span className="font-mono font-medium text-dark">ML-AR-88291</span></div>
              <div>Last sync: <span className="font-medium text-dark">10:45 AM today</span></div>
            </div>
            <button onClick={() => { setTokenStatus('valid'); toast.success('Token refreshed!') }}
              className="btn-primary w-full mt-3 text-xs py-2">Refresh Token</button>
          </div>

          {/* Order Sync */}
          <div className="card">
            <div className="section-title mb-3">Order Sync Timeline</div>
            <div className="flex flex-col gap-2">
              {syncTimeline.map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${s.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span className="text-gray-500 w-12">{s.time}</span>
                  <span className={`font-medium ${s.type === 'success' ? 'text-dark' : 'text-red-500'}`}>
                    {s.type === 'success' ? `${s.orders} orders synced` : 'Sync failed'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Listing Health */}
      <div className="card">
        <div className="section-title mb-1">Listing Health Meter</div>
        <div className="text-xs text-gray-400 mb-4">Active listings performance score</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {listings.map(l => (
            <div key={l.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary/30 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-sm font-semibold text-dark">{l.name}</div>
                  <div className="font-mono text-xs text-gray-400">{l.id}</div>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${healthColor(l.health)}`}>{l.health}%</span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div className={`h-full ${healthBar(l.health)} rounded-full`} style={{ width: `${l.health}%` }} />
              </div>
              <div className="flex gap-4 text-xs text-gray-500">
                <span>{l.views.toLocaleString()} views</span>
                <span>{l.sold} sold</span>
                <span>{Math.round(l.sold / l.views * 100)}% CVR</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

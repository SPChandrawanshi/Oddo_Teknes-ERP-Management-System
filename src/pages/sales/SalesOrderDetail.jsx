import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Package, Truck, FileText, History,
  MapPin, Calendar, CheckCircle2, Clock, User, ChevronRight
} from 'lucide-react'

const steps = ['Quotation', 'Confirmed', 'Processing', 'Shipped', 'Delivered']

const orderData = {
  id: 'SO-2024',
  channel: 'Mercado Libre',
  customer: 'Distribuidora Norte SA',
  contact: 'Juan Martinez',
  email: 'j.martinez@distnorte.com',
  phone: '+54 11 2345-6789',
  date: 'Feb 20, 2024',
  eta: 'Feb 26, 2024',
  status: 'Processing',
  step: 3,
  total: '$8,420.00',
  subtotal: '$7,700.00',
  tax: '$720.00',
  items: [
    { sku: 'PRD-441', name: 'Widget Pro X', qty: 5, price: '$420.00', total: '$2,100.00' },
    { sku: 'PRD-227', name: 'Connector 3A', qty: 3, price: '$350.00', total: '$1,050.00' },
    { sku: 'PRD-889', name: 'Adapter USB-C', qty: 2, price: '$280.00', total: '$560.00' },
    { sku: 'PRD-312', name: 'Cable Fiber 2m', qty: 4, price: '$130.00', total: '$520.00' },
  ],
  delivery: {
    carrier: 'OCA Express',
    tracking: 'OCA-8821-BUE',
    from: 'WH-BUE-01, Buenos Aires',
    to: '25 de Mayo 1420, San Telmo, Buenos Aires',
    weight: '18.4 kg',
    dims: '60x40x35 cm',
  },
  history: [
    { date: 'Feb 20, 2024 09:12', action: 'Order created from Mercado Libre sync', user: 'System' },
    { date: 'Feb 20, 2024 10:45', action: 'Confirmed and reserved inventory', user: 'Maria Garcia' },
    { date: 'Feb 21, 2024 08:30', action: 'Invoice INV-0841 generated', user: 'Carlos Ruiz' },
    { date: 'Feb 22, 2024 14:15', action: 'Assigned to carrier OCA Express', user: 'Ana Lopez' },
  ],
}

const tabs = [
  { id: 'overview', label: 'Overview', icon: FileText },
  { id: 'delivery', label: 'Delivery', icon: Truck },
  { id: 'invoice', label: 'Invoice', icon: FileText },
  { id: 'history', label: 'History', icon: History },
]

export default function SalesOrderDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [tab, setTab] = useState('overview')
  const order = orderData

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/sales')} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-primary transition-all">
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="page-header mb-0">{order.id}</h2>
            <span className={`badge ${order.step >= 5 ? 'badge-success' : 'badge-info'}`}>{order.status}</span>
            <span className="text-xs text-gray-400 bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded-full font-medium">{order.channel}</span>
          </div>
          <p className="page-subtitle">Customer: {order.customer}</p>
        </div>
        <div className="hidden sm:flex gap-2">
          <button className="btn-outline text-xs">Print Invoice</button>
          <button className="btn-primary text-xs">Mark Delivered</button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="card">
        <div className="text-xs font-semibold text-gray-500 mb-4">ORDER PROGRESS</div>
        <div className="flex items-center">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                  i + 1 < order.step ? 'bg-primary border-primary text-white' :
                  i + 1 === order.step ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' :
                  'bg-white border-gray-200 text-gray-400'
                }`}>
                  {i + 1 < order.step ? <CheckCircle2 size={16} /> : i + 1}
                </div>
                <div className={`text-[10px] font-medium mt-1.5 whitespace-nowrap ${i + 1 <= order.step ? 'text-primary' : 'text-gray-400'}`}>
                  {step}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 ${i + 1 < order.step ? 'bg-primary' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-100">
        {tabs.map(t => {
          const Icon = t.icon
          return (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
                tab === t.id ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-dark'
              }`}>
              <Icon size={14} />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Order Items */}
          <div className="card lg:col-span-2">
            <div className="section-title mb-4">Order Items</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="table-header text-left pb-3 pr-4">SKU</th>
                    <th className="table-header text-left pb-3 pr-4">Product</th>
                    <th className="table-header text-right pb-3 pr-4">Qty</th>
                    <th className="table-header text-right pb-3 pr-4">Price</th>
                    <th className="table-header text-right pb-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map(item => (
                    <tr key={item.sku} className="table-row">
                      <td className="py-3 pr-4 font-mono text-xs text-primary font-semibold">{item.sku}</td>
                      <td className="py-3 pr-4 font-medium text-dark">{item.name}</td>
                      <td className="py-3 pr-4 text-right text-gray-600">{item.qty}</td>
                      <td className="py-3 pr-4 text-right text-gray-600">{item.price}</td>
                      <td className="py-3 text-right font-semibold text-dark">{item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col items-end gap-1 mt-4 pt-4 border-t border-gray-50">
              <div className="flex justify-between w-48 text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">{order.subtotal}</span>
              </div>
              <div className="flex justify-between w-48 text-sm">
                <span className="text-gray-500">Tax (IVA 21%)</span>
                <span className="font-medium">{order.tax}</span>
              </div>
              <div className="flex justify-between w-48 text-base font-bold border-t border-gray-100 pt-2 mt-1">
                <span>Total</span>
                <span className="text-primary">{order.total}</span>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="section-title mb-3">Customer</div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={16} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-dark">{order.customer}</div>
                  <div className="text-xs text-gray-400">{order.contact}</div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-gray-500">
                <div>{order.email}</div>
                <div>{order.phone}</div>
              </div>
            </div>
            <div className="card">
              <div className="section-title mb-3">Order Details</div>
              <div className="flex flex-col gap-2 text-xs">
                {[
                  ['Date', order.date],
                  ['ETA', order.eta],
                  ['Channel', order.channel],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-gray-400">{k}</span>
                    <span className="font-medium text-dark">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'delivery' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card">
            <div className="section-title mb-4">Delivery Information</div>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Carrier', value: orderData.delivery.carrier, icon: Truck },
                { label: 'Tracking Number', value: orderData.delivery.tracking, icon: MapPin },
                { label: 'From', value: orderData.delivery.from, icon: MapPin },
                { label: 'To', value: orderData.delivery.to, icon: MapPin },
                { label: 'Weight', value: orderData.delivery.weight, icon: Package },
                { label: 'Dimensions', value: orderData.delivery.dims, icon: Package },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">{label}</div>
                    <div className="text-sm font-medium text-dark">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="section-title mb-4">Delivery Timeline</div>
            <div className="flex flex-col gap-4">
              {[
                { stage: 'Order Picked', done: true, date: 'Feb 21' },
                { stage: 'Dispatched', done: true, date: 'Feb 22' },
                { stage: 'In Transit', done: true, date: 'Feb 23' },
                { stage: 'Out for Delivery', done: false, date: 'Feb 26' },
                { stage: 'Delivered', done: false, date: 'Feb 26' },
              ].map((s, i, arr) => (
                <div key={s.stage} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${s.done ? 'bg-primary' : 'bg-gray-200'}`}>
                      {s.done ? <CheckCircle2 size={12} className="text-white" /> : <Clock size={10} className="text-gray-400" />}
                    </div>
                    {i < arr.length - 1 && <div className={`w-0.5 flex-1 mt-1 ${s.done ? 'bg-primary' : 'bg-gray-200'}`} style={{ minHeight: '24px' }} />}
                  </div>
                  <div className="pb-4">
                    <div className={`text-sm font-medium ${s.done ? 'text-dark' : 'text-gray-400'}`}>{s.stage}</div>
                    <div className="text-xs text-gray-400">{s.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'invoice' && (
        <div className="card max-w-2xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-lg font-bold text-dark">INVOICE #INV-0841</div>
              <div className="text-xs text-gray-400 mt-0.5">Issued: Feb 21, 2024</div>
            </div>
            <span className="badge badge-success">Paid</span>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <div className="text-xs text-gray-400 mb-1">Bill From</div>
              <div className="font-semibold text-dark">Oddo_Teknes SRL</div>
              <div className="text-gray-500 text-xs">CUIT: 30-12345678-9</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">Bill To</div>
              <div className="font-semibold text-dark">{order.customer}</div>
              <div className="text-gray-500 text-xs">CUIT: 30-98765432-1</div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-t border-gray-100">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-header text-left py-2">Item</th>
                  <th className="table-header text-right py-2">Qty</th>
                  <th className="table-header text-right py-2">Price</th>
                  <th className="table-header text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map(item => (
                  <tr key={item.sku} className="border-b border-gray-50">
                    <td className="py-2.5">{item.name}</td>
                    <td className="py-2.5 text-right">{item.qty}</td>
                    <td className="py-2.5 text-right">{item.price}</td>
                    <td className="py-2.5 text-right font-semibold">{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4">
            <div className="flex flex-col gap-1 w-48">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{order.subtotal}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">IVA 21%</span><span>{order.tax}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100"><span>Total</span><span className="text-primary">{order.total}</span></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="card max-w-2xl">
          <div className="section-title mb-4">Activity History</div>
          <div className="relative pl-6">
            <div className="timeline-line" />
            {order.history.map((h, i) => (
              <div key={i} className="relative flex flex-col gap-0.5 mb-5 last:mb-0">
                <div className="absolute -left-6 w-3 h-3 rounded-full bg-primary border-2 border-white shadow-sm top-0.5" />
                <div className="text-xs text-gray-400">{h.date}</div>
                <div className="text-sm font-medium text-dark">{h.action}</div>
                <div className="text-xs text-gray-400">by {h.user}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

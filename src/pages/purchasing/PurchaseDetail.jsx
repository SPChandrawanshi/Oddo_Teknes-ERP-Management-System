import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Building2, Package, Ship, CheckCircle2, Clock, Truck } from 'lucide-react'

const poData = {
  id: 'PO-001', vendor: 'Global Import SA', contact: 'Roberto Silva', email: 'r.silva@globalimport.com',
  phone: '+54 11 9876-5432', country: 'Argentina', date: 'Feb 18, 2024', eta: 'Feb 26, 2024',
  status: 'Confirmed', total: '$62,400.00',
  items: [
    { sku: 'PRD-001', name: 'Widget Pro X', qty: 300, price: '$120.00', total: '$36,000.00' },
    { sku: 'PRD-002', name: 'Connector 3A', qty: 500, price: '$18.00', total: '$9,000.00' },
    { sku: 'PRD-005', name: 'Switch 8-Port', qty: 80, price: '$65.00', total: '$5,200.00' },
    { sku: 'PRD-011', name: 'Ethernet Cat6', qty: 1200, price: '$5.00', total: '$6,000.00' },
    { sku: 'PRD-009', name: 'Power Strip 6-Out', qty: 300, price: '$14.00', total: '$4,200.00' },
    { sku: 'PRD-012', name: 'Wall Mount Kit', qty: 200, price: '$9.00', total: '$1,800.00' },
  ],
  shipment: { carrier: 'COSCO', container: 'CONT-8821', origin: 'Shanghai, CN', dest: 'Buenos Aires, ARG', progress: 65, dept: 'Feb 10', eta: 'Feb 26' },
}

const stages = [
  { label: 'Draft', done: true }, { label: 'Sent to Vendor', done: true },
  { label: 'Confirmed', done: true }, { label: 'Shipped', done: false }, { label: 'Received', done: false },
]

export default function PurchaseDetail() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/purchasing')} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-primary transition-all">
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="page-header mb-0">{poData.id}</h2>
            <span className="badge badge-success">{poData.status}</span>
          </div>
          <p className="page-subtitle">{poData.vendor} • {poData.date}</p>
        </div>
        <div className="hidden sm:flex gap-2">
          <button className="btn-outline text-xs">Download PDF</button>
          <button className="btn-primary text-xs">Mark Received</button>
        </div>
      </div>

      {/* Shipment Tracker */}
      <div className="card">
        <div className="section-title mb-3">Shipment Status Tracker</div>
        <div className="flex items-center mb-4">
          {stages.map((s, i, arr) => (
            <div key={s.label} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${s.done ? 'bg-primary border-primary text-white' : 'bg-white border-gray-200 text-gray-400'}`}>
                  {s.done ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <div className={`text-[10px] font-medium mt-1 ${s.done ? 'text-primary' : 'text-gray-400'} text-center hidden sm:block`}>{s.label}</div>
              </div>
              {i < arr.length - 1 && <div className={`flex-1 h-0.5 mx-1 ${s.done ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3 pt-3 border-t border-gray-50">
          {[
            ['Container', poData.shipment.container],
            ['Carrier', poData.shipment.carrier],
            ['Departed', poData.shipment.dept],
            ['ETA', poData.shipment.eta],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-xs text-gray-400">{k}</div>
              <div className="text-sm font-semibold text-dark font-mono">{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{poData.shipment.origin}</span>
            <span>{poData.shipment.progress}%</span>
            <span>{poData.shipment.dest}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${poData.shipment.progress}%` }} />
          </div>
        </div>
      </div>

      {/* Items + Vendor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="section-title mb-4">Ordered Products</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="table-header text-left pb-3 pr-4">SKU</th>
                  <th className="table-header text-left pb-3 pr-4">Product</th>
                  <th className="table-header text-right pb-3 pr-4">Qty</th>
                  <th className="table-header text-right pb-3 pr-4">Unit Price</th>
                  <th className="table-header text-right pb-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {poData.items.map(i => (
                  <tr key={i.sku} className="table-row">
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-primary">{i.sku}</td>
                    <td className="py-3 pr-4 text-dark font-medium">{i.name}</td>
                    <td className="py-3 pr-4 text-right text-gray-600">{i.qty}</td>
                    <td className="py-3 pr-4 text-right text-gray-600">{i.price}</td>
                    <td className="py-3 text-right font-semibold text-dark">{i.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-3 pt-3 border-t border-gray-50">
            <div className="text-right">
              <span className="text-sm text-gray-500">Grand Total: </span>
              <span className="text-lg font-bold text-primary">{poData.total}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="section-title mb-4">Vendor Information</div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Building2 size={20} className="text-primary" />
            </div>
            <div>
              <div className="font-semibold text-dark">{poData.vendor}</div>
              <div className="text-xs text-gray-400">{poData.country}</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-xs">
            {[['Contact', poData.contact], ['Email', poData.email], ['Phone', poData.phone]].map(([k, v]) => (
              <div key={k}>
                <div className="text-gray-400">{k}</div>
                <div className="font-medium text-dark mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

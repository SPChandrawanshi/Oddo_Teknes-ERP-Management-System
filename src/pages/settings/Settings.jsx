import { useState } from 'react'
import {
  Users, Shield, Key, Plug, Zap, Plus, Edit2, Trash2,
  Copy, Eye, EyeOff, CheckCircle2, ToggleLeft, ToggleRight
} from 'lucide-react'
import toast from 'react-hot-toast'

const sections = [
  { id: 'users', icon: Users, label: 'Users' },
  { id: 'roles', icon: Shield, label: 'Roles & Permissions' },
  { id: 'apikeys', icon: Key, label: 'API Keys' },
  { id: 'connectors', icon: Plug, label: 'Connector Settings' },
  { id: 'automation', icon: Zap, label: 'Automation Rules' },
]

const usersData = [
  { id: 1, name: 'Maria Garcia', email: 'maria@oddoteknes.com', role: 'Admin', status: 'Active', last: '2m ago' },
  { id: 2, name: 'Carlos Ruiz', email: 'carlos@oddoteknes.com', role: 'Operator', status: 'Active', last: '1h ago' },
  { id: 3, name: 'Ana Lopez', email: 'ana@oddoteknes.com', role: 'Viewer', status: 'Active', last: '3h ago' },
  { id: 4, name: 'Pedro Sanchez', email: 'pedro@oddoteknes.com', role: 'Operator', status: 'Inactive', last: '3d ago' },
]

const rolesData = [
  { role: 'Super Admin', users: 1, permissions: 'Full Access', color: 'badge-danger' },
  { role: 'Admin', users: 2, permissions: 'All modules, no delete', color: 'badge-warning' },
  { role: 'Operator', users: 3, permissions: 'Sales, Inventory, Batch', color: 'badge-info' },
  { role: 'Viewer', users: 5, permissions: 'Read-only all modules', color: 'badge-success' },
]

const apiKeys = [
  { name: 'ML Production Key', key: 'sk_live_ml_89bc...4a21', env: 'Production', created: 'Jan 15', status: 'Active' },
  { name: 'Amazon SP-API', key: 'amzn_spapi_7f2e...88d4', env: 'Production', created: 'Jan 20', status: 'Active' },
  { name: 'WooCommerce WP', key: 'wc_live_ck_4821...ff19', env: 'Production', created: 'Feb 01', status: 'Active' },
  { name: 'Development Test', key: 'sk_test_dev_1234...5678', env: 'Development', created: 'Feb 10', status: 'Revoked' },
]

const connectors = [
  { name: 'Mercado Libre', status: true, lastSync: '10:45 AM', delay: '15m' },
  { name: 'Amazon', status: true, lastSync: '10:30 AM', delay: '30m' },
  { name: 'WooCommerce', status: true, lastSync: '10:15 AM', delay: '15m' },
  { name: 'Fiscal API (AFIP)', status: false, lastSync: 'Not configured', delay: '—' },
]

const automations = [
  { id: 1, name: 'Low Stock Alert', trigger: 'Stock < min threshold', action: 'Email + notification', active: true },
  { id: 2, name: 'Auto-sync Marketplaces', trigger: 'Every 15 minutes', action: 'Trigger sync for all channels', active: true },
  { id: 3, name: 'Invoice Overdue Alert', trigger: 'Invoice 7d overdue', action: 'Email to finance team', active: true },
  { id: 4, name: 'Container Arrival Notify', trigger: 'ETA within 48h', action: 'Notify logistics team', active: false },
]

export default function Settings() {
  const [section, setSection] = useState('users')
  const [showKeys, setShowKeys] = useState({})
  const [rules, setRules] = useState(automations)
  const [connState, setConnState] = useState(connectors)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-full">
      {/* Left Nav */}
      <div className="lg:col-span-1">
        <div className="card">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Configuration</div>
          <div className="flex flex-col gap-1">
            {sections.map(s => {
              const Icon = s.icon
              return (
                <button key={s.id} onClick={() => setSection(s.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${section === s.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'}`}>
                  <Icon size={16} />
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="lg:col-span-3">
        {section === 'users' && (
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="section-title">User Management</div>
                <div className="text-xs text-gray-400">{usersData.length} users registered</div>
              </div>
              <button onClick={() => toast.success('Invite sent!')} className="btn-primary text-xs flex items-center gap-1.5">
                <Plus size={13} /> Invite User
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    {['Name', 'Email', 'Role', 'Status', 'Last Active', ''].map(h => (
                      <th key={h} className="table-header text-left pb-3 pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {usersData.map(u => (
                    <tr key={u.id} className="table-row">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-primary">{u.name[0]}</span>
                          </div>
                          <span className="font-medium text-dark">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-gray-500 text-xs">{u.email}</td>
                      <td className="py-3 pr-4"><span className="badge badge-info">{u.role}</span></td>
                      <td className="py-3 pr-4"><span className={`badge ${u.status === 'Active' ? 'badge-success' : 'bg-gray-100 text-gray-500 badge'}`}>{u.status}</span></td>
                      <td className="py-3 pr-4 text-xs text-gray-400">{u.last}</td>
                      <td className="py-3">
                        <div className="flex gap-1">
                          <button onClick={() => toast.success('Edit user')} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-primary transition-all"><Edit2 size={13} /></button>
                          <button onClick={() => toast.error('Access removed')} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'roles' && (
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="section-title">Roles & Permissions</div>
              <button onClick={() => toast.success('New role created!')} className="btn-primary text-xs flex items-center gap-1.5"><Plus size={13} />New Role</button>
            </div>
            <div className="flex flex-col gap-3">
              {rolesData.map(r => (
                <div key={r.role} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-4 hover:border-primary/30 transition-all">
                  <Shield size={18} className="text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-dark">{r.role}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{r.permissions}</div>
                  </div>
                  <span className={`badge ${r.color}`}>{r.users} users</span>
                  <button onClick={() => toast.success('Edit role')} className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-400 hover:text-primary transition-all"><Edit2 size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'apikeys' && (
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="section-title">API Keys</div>
              <button onClick={() => toast.success('New key generated!')} className="btn-primary text-xs flex items-center gap-1.5"><Plus size={13} />Generate Key</button>
            </div>
            <div className="flex flex-col gap-3">
              {apiKeys.map((k, i) => (
                <div key={k.name} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-sm font-semibold text-dark">{k.name}</div>
                      <div className="text-xs text-gray-400">Created {k.created} • <span className="badge badge-info text-[10px]">{k.env}</span></div>
                    </div>
                    <span className={`badge ${k.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{k.status}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <code className="flex-1 font-mono text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-gray-500">
                      {showKeys[i] ? k.key : k.key.replace(/[^.]/g, '•').substring(0, 24) + k.key.slice(-6)}
                    </code>
                    <button onClick={() => setShowKeys(s => ({ ...s, [i]: !s[i] }))} className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all">
                      {showKeys[i] ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    <button onClick={() => { navigator.clipboard?.writeText(k.key); toast.success('Copied!') }} className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all">
                      <Copy size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'connectors' && (
          <div className="card">
            <div className="section-title mb-4">Connector Settings</div>
            <div className="flex flex-col gap-3">
              {connState.map((c, i) => (
                <div key={c.name} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${c.status ? 'bg-emerald-500' : 'bg-gray-300'} ${c.status ? 'animate-pulse-slow' : ''}`} />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-dark">{c.name}</div>
                    <div className="text-xs text-gray-400">Last sync: {c.lastSync} • Interval: {c.delay}</div>
                  </div>
                  <button onClick={() => {
                    setConnState(s => s.map((x, j) => j === i ? { ...x, status: !x.status } : x))
                    toast.success(`${c.name} ${c.status ? 'disabled' : 'enabled'}!`)
                  }} className="text-gray-400 hover:text-primary transition-colors">
                    {c.status ? <ToggleRight size={24} className="text-primary" /> : <ToggleLeft size={24} />}
                  </button>
                  <button onClick={() => toast.success('Trigger sync!')} className="btn-outline text-xs py-1">Sync Now</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'automation' && (
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="section-title">Automation Rules</div>
              <button onClick={() => toast.success('New rule added!')} className="btn-primary text-xs flex items-center gap-1.5"><Plus size={13} />New Rule</button>
            </div>
            <div className="flex flex-col gap-3">
              {rules.map((rule, i) => (
                <div key={rule.id} className={`p-4 rounded-xl border transition-all ${rule.active ? 'bg-primary/5 border-primary/20' : 'bg-gray-50 border-gray-100'}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${rule.active ? 'bg-primary/10' : 'bg-gray-200'}`}>
                      <Zap size={14} className={rule.active ? 'text-primary' : 'text-gray-400'} style={rule.active ? { color: '#01A3A4' } : {}} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-dark">{rule.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        <span className="font-medium text-gray-500">Trigger:</span> {rule.trigger}
                      </div>
                      <div className="text-xs text-gray-400">
                        <span className="font-medium text-gray-500">Action:</span> {rule.action}
                      </div>
                    </div>
                    <button onClick={() => {
                      setRules(rs => rs.map((r, j) => j === i ? { ...r, active: !r.active } : r))
                      toast.success(`Rule ${rule.active ? 'disabled' : 'enabled'}!`)
                    }} className="flex-shrink-0">
                      {rule.active ? <ToggleRight size={24} className="text-primary" /> : <ToggleLeft size={24} className="text-gray-400" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap, Shield, Globe, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: 'admin@oddoteknes.com', password: '', code: '', env: 'production' })

  const handleLogin = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Welcome back, Admin!')
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Gradient Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 animated-gradient p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 -left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute bottom-32 -right-20 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white/5" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <div className="text-white text-lg font-bold">Oddo_Teknes</div>
            <div className="text-white/70 text-xs">Enterprise Resource Planning</div>
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 float-animation">
          <div className="text-5xl font-extrabold text-white leading-tight mb-4">
            Operational<br />
            Excellence<br />
            <span className="text-white/60">Redefined</span>
          </div>
          <p className="text-white/70 text-base leading-relaxed max-w-sm">
            Manage your entire supply chain, marketplace integrations, accounting, and logistics from one unified platform.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {[
              { icon: Globe, text: 'Multi-marketplace sync (ML, Amazon, WooCommerce)' },
              { icon: Shield, text: 'Enterprise-grade security & role management' },
              { icon: Zap, text: 'Real-time inventory & logistics tracking' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className="text-white" />
                </div>
                <span className="text-white/80 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10 text-white/40 text-xs">
          © 2024 Oddo_Teknes. All rights reserved.
        </div>
      </div>

      {/* Right Auth Panel */}
      <div className="flex-1 flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <div className="text-dark text-lg font-bold">Oddo_Teknes</div>
              <div className="text-gray-400 text-xs">ERP Platform</div>
            </div>
          </div>

          <div className="card shadow-card-hover">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-dark">Sign in</h2>
              <p className="text-sm text-gray-500 mt-1">Access your ERP workspace</p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                  placeholder="admin@company.com"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="input-field pr-10"
                    placeholder="Enter your password"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* 2FA */}
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">2FA Code <span className="font-normal text-gray-400">(optional)</span></label>
                <input
                  type="text"
                  value={form.code}
                  onChange={e => setForm({ ...form, code: e.target.value })}
                  className="input-field"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>

              {/* Environment */}
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Environment</label>
                <div className="relative">
                  <select
                    value={form.env}
                    onChange={e => setForm({ ...form, env: e.target.value })}
                    className="input-field appearance-none pr-8"
                  >
                    <option value="production">🟢 Production</option>
                    <option value="staging">🟡 Staging</option>
                    <option value="development">🔵 Development</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 mt-2 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign in to ERP'
                )}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-gray-100 text-center">
              <span className="text-xs text-gray-400">Demo access: </span>
              <span className="text-xs text-primary font-medium">admin@oddoteknes.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

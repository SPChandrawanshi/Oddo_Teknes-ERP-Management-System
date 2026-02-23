import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import SalesOverview from './pages/sales/SalesOverview'
import SalesOrderDetail from './pages/sales/SalesOrderDetail'
import InventoryOverview from './pages/inventory/InventoryOverview'
import ProductCatalog from './pages/inventory/ProductCatalog'
import StockMovement from './pages/inventory/StockMovement'
import BatchOperations from './pages/batch/BatchOperations'
import PurchaseDashboard from './pages/purchasing/PurchaseDashboard'
import PurchaseDetail from './pages/purchasing/PurchaseDetail'
import MercadoLibre from './pages/marketplace/MercadoLibre'
import Amazon from './pages/marketplace/Amazon'
import WooCommerce from './pages/marketplace/WooCommerce'
import ShipmentTracker from './pages/logistics/ShipmentTracker'
import ReturnsPipeline from './pages/returns/ReturnsPipeline'
import Accounting from './pages/accounting/Accounting'
import Reports from './pages/reports/Reports'
import Settings from './pages/settings/Settings'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: '12px', fontSize: '14px' } }} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          {/* Sales */}
          <Route path="sales" element={<SalesOverview />} />
          <Route path="sales/:id" element={<SalesOrderDetail />} />
          {/* Inventory */}
          <Route path="inventory" element={<InventoryOverview />} />
          <Route path="inventory/catalog" element={<ProductCatalog />} />
          <Route path="inventory/movements" element={<StockMovement />} />
          {/* Batch */}
          <Route path="batch" element={<BatchOperations />} />
          {/* Purchasing */}
          <Route path="purchasing" element={<PurchaseDashboard />} />
          <Route path="purchasing/:id" element={<PurchaseDetail />} />
          {/* Marketplace */}
          <Route path="marketplace/mercadolibre" element={<MercadoLibre />} />
          <Route path="marketplace/amazon" element={<Amazon />} />
          <Route path="marketplace/woocommerce" element={<WooCommerce />} />
          {/* Logistics */}
          <Route path="logistics" element={<ShipmentTracker />} />
          {/* Returns */}
          <Route path="returns" element={<ReturnsPipeline />} />
          {/* Accounting */}
          <Route path="accounting" element={<Accounting />} />
          {/* Reports */}
          <Route path="reports" element={<Reports />} />
          {/* Settings */}
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthProvider";
import RequireAuth from "./auth/RequireAuth";
import RequireRole from "./auth/RequireRole";

import LoginPage from "./pages/LoginPage";
import UsersPage from "./pages/admin/UsersPage";
import UserCreatePage from "./pages/admin/UserCreatePage";
import UserDetailPage from "./pages/admin/UserDetailPage";
import UserRolesPage from "./pages/admin/UserRolesPage";
import UserPasswordPage from "./pages/admin/UserPasswordPage";

import CustomerListPage from "./pages/customers/CustomerListPage";
import CustomerCreatePage from "./pages/customers/CustomerCreatePage";
import CustomerDetailPage from "./pages/customers/CustomerDetailPage";
import CustomerEditPage from "./pages/customers/CustomerEditPage";

import CategoryListPage from "./pages/catalog/categories/CategoryListPage";
import CategoryCreatePage from "./pages/catalog/categories/CategoryCreatePage";

import MedicineListPage from "./pages/catalog/medicines/MedicineListPage";
import MedicineCreatePage from "./pages/catalog/medicines/MedicineCreatePage";
import MedicineDetailPage from "./pages/catalog/medicines/MedicineDetailPage";
import MedicineEditPage from "./pages/catalog/medicines/MedicineEditPage";
import MedicinePricePage from "./pages/catalog/medicines/MedicinePricePage";

import InventoryLotsPage from "./pages/inventory/InventoryLotsPage";
import InventoryLotDetailPage from "./pages/inventory/InventoryLotDetailPage";
import InventorySummaryPage from "./pages/inventory/InventorySummaryPage";
import InventoryAlertsPage from "./pages/inventory/InventoryAlertsPage";
import InventoryTransactionsPage from "./pages/inventory/InventoryTransactionsPage";
import InventoryActionsPage from "./pages/inventory/InventoryActionsPage";

import SupplierListPage from "./pages/purchase/SupplierListPage";
import SupplierCreatePage from "./pages/purchase/SupplierCreatePage";
import PurchaseListPage from "./pages/purchase/PurchaseListPage";
import PurchaseCreatePage from "./pages/purchase/PurchaseCreatePage";
import PurchaseDetailPage from "./pages/purchase/PurchaseDetailPage";
import PurchaseEditPage from "./pages/purchase/PurchaseEditPage";

import SalesInvoiceListPage from "./pages/sales/SalesInvoiceListPage";
import SalesInvoiceCreatePage from "./pages/sales/SalesInvoiceCreatePage";
import SalesInvoiceDetailPage from "./pages/sales/SalesInvoiceDetailPage";
import SalesInvoiceCheckoutPayPage from "./pages/sales/SalesInvoiceCheckoutPayPage";

import PrescriptionListPage from "./pages/prescriptions/PrescriptionListPage";
import PrescriptionCreatePage from "./pages/prescriptions/PrescriptionCreatePage";
import PrescriptionDetailPage from "./pages/prescriptions/PrescriptionDetailPage";
import PrescriptionEditStatusPage from "./pages/prescriptions/PrescriptionEditStatusPage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import PharmacistDashboardPage from "./pages/pharmacist/PharmacistDashboardPage";
import CashierDashboardPage from "./pages/cashier/CashierDashboardPage";

/** route theo role */
function routeByRole(roles = []) {
  const r = Array.isArray(roles) ? roles : [];
  if (r.includes("ADMIN")) return "/admin";
  if (r.includes("PHARMACIST")) return "/pharmacist";
  if (r.includes("CASHIER")) return "/cashier";
  return "/customers";
}

/** page redirect "/"*/
function HomeRedirect() {
  const { auth } = useAuth();
  if (!auth?.token) return <Navigate to="/login" replace />;
  return <Navigate to={routeByRole(auth.roles)} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/"
            element={
              <RequireAuth>
                <HomeRedirect />
              </RequireAuth>
            }
          />

          {/* ===== DASHBOARD ===== */}
          <Route
            path="/admin"
            element={
              <RequireRole role="ADMIN">
                <AdminDashboardPage />
              </RequireRole>
            }
          />

          <Route
            path="/pharmacist"
            element={
              <RequireRole role="PHARMACIST">
                <PharmacistDashboardPage />
              </RequireRole>
            }
          />

          <Route
            path="/cashier"
            element={
              <RequireRole role="CASHIER">
                <CashierDashboardPage />
              </RequireRole>
            }
          />

          {/* ===== ADMIN USERS ===== */}
          <Route
            path="/admin/users"
            element={
              <RequireRole role="ADMIN">
                <UsersPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/users/new"
            element={
              <RequireRole role="ADMIN">
                <UserCreatePage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/users/:id"
            element={
              <RequireRole role="ADMIN">
                <UserDetailPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/users/:id/roles"
            element={
              <RequireRole role="ADMIN">
                <UserRolesPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/users/:id/password"
            element={
              <RequireRole role="ADMIN">
                <UserPasswordPage />
              </RequireRole>
            }
          />

          {/* ===== CUSTOMERS ===== */}
          <Route
            path="/customers"
            element={
              <RequireAuth>
                <CustomerListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/customers/new"
            element={
              <RequireAuth>
                <CustomerCreatePage />
              </RequireAuth>
            }
          />
          <Route
            path="/customers/:id"
            element={
              <RequireAuth>
                <CustomerDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/customers/:id/edit"
            element={
              <RequireAuth>
                <CustomerEditPage />
              </RequireAuth>
            }
          />

          {/* ===== CATEGORIES ===== */}
          <Route
            path="/catalog/categories"
            element={
              <RequireAuth>
                <CategoryListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/catalog/categories/new"
            element={
              <RequireRole role="ADMIN">
                <CategoryCreatePage />
              </RequireRole>
            }
          />

          {/* ===== MEDICINES ===== */}
          <Route
            path="/catalog/medicines"
            element={
              <RequireAuth>
                <MedicineListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/catalog/medicines/new"
            element={
              <RequireRole role="ADMIN">
                <MedicineCreatePage />
              </RequireRole>
            }
          />
          <Route
            path="/catalog/medicines/:id"
            element={
              <RequireAuth>
                <MedicineDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/catalog/medicines/:id/edit"
            element={
              <RequireRole role="ADMIN">
                <MedicineEditPage />
              </RequireRole>
            }
          />
          <Route
            path="/catalog/medicines/:id/price"
            element={
              <RequireRole role="ADMIN">
                <MedicinePricePage />
              </RequireRole>
            }
          />

          {/* ===== INVENTORY ===== */}
          <Route
            path="/inventory/lots"
            element={
              <RequireAuth>
                <InventoryLotsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/inventory/lots/:lotId"
            element={
              <RequireAuth>
                <InventoryLotDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/inventory/summary"
            element={
              <RequireAuth>
                <InventorySummaryPage />
              </RequireAuth>
            }
          />
          <Route
            path="/inventory/alerts"
            element={
              <RequireAuth>
                <InventoryAlertsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/inventory/transactions"
            element={
              <RequireRole role="ADMIN">
                <InventoryTransactionsPage />
              </RequireRole>
            }
          />
          <Route
            path="/inventory/actions"
            element={
              <RequireRole role="ADMIN">
                <InventoryActionsPage />
              </RequireRole>
            }
          />

          {/* ===== PURCHASES ===== */}
          <Route
            path="/purchase/suppliers"
            element={
              <RequireAuth>
                <SupplierListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/purchase/suppliers/new"
            element={
              <RequireAuth>
                <SupplierCreatePage />
              </RequireAuth>
            }
          />
          <Route
            path="/purchase/purchases"
            element={
              <RequireAuth>
                <PurchaseListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/purchase/purchases/new"
            element={
              <RequireAuth>
                <PurchaseCreatePage />
              </RequireAuth>
            }
          />
          <Route
            path="/purchase/purchases/:id"
            element={
              <RequireAuth>
                <PurchaseDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/purchase/purchases/:id/edit"
            element={
              <RequireAuth>
                <PurchaseEditPage />
              </RequireAuth>
            }
          />

          {/* ===== SALES ===== */}
          <Route
            path="/sales/invoices"
            element={
              <RequireAuth>
                <SalesInvoiceListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/sales/invoices/new"
            element={
              <RequireAuth>
                <SalesInvoiceCreatePage />
              </RequireAuth>
            }
          />
          <Route
            path="/sales/invoices/:id"
            element={
              <RequireAuth>
                <SalesInvoiceDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/sales/invoices/:id/checkout"
            element={
              <RequireAuth>
                <SalesInvoiceCheckoutPayPage />
              </RequireAuth>
            }
          />

          {/* ===== PRESCRIPTIONS ===== */}
          <Route
            path="/prescriptions"
            element={
              <RequireAuth>
                <PrescriptionListPage />
              </RequireAuth>
            }
          />
          <Route
            path="/prescriptions/new"
            element={
              <RequireAuth>
                <PrescriptionCreatePage />
              </RequireAuth>
            }
          />
          <Route
            path="/prescriptions/:id"
            element={
              <RequireAuth>
                <PrescriptionDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/prescriptions/:id/status"
            element={
              <RequireAuth>
                <PrescriptionEditStatusPage />
              </RequireAuth>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import LoginPage from "../pages/LoginPage";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import Layout from "../component/Layout";
import ProductList from '../features/products/ProductList';
import ProductForm from "../features/products/ProductForm";
import POSScreen from "../features/pos/POSScreen";
import SaleReturnSearch from "../features/sales/SaleReturnSearch";
import CustomerList from "../features/customers/CustomerList";
import AddProductPage from "../features/products/AddProduct";
import EditProductPage from "../features/products/EditProduct";
import AccountList from "../features/financialAccounts/AccountList";
import AddAccountPage from "../features/financialAccounts/AddAccount";
import EditAccountPage from "../features/financialAccounts/EditAccount";
import SaleList from "../features/sales/SaleList";
import AddCategoryPage from "../features/categories/AddCategoryPage";
import CategoryList from "../features/categories/CategoryList";
import SaleReturnPage from "../features/sales/SaleReturnPage";
import EditCategoryPage from "../features/categories/EditCategoryPage";
import CustomerForm from "../features/customers/CustomerForm";
import AddCustomerPage from "../features/customers/AddCustomerPage";
import EditCustomerPage from '../features/customers/EditCustomerPage';
import Purchase from "../features/purchases/Purchase";
import PurchaseList from "../features/purchases/PurchaseList";
import PurchaseReturn from "../features/purchases/PurchaseReturn";
import PurchaseReturnSearch from "../features/purchases/PurchaseReturnSearch";
import SupplierList from "../features/supplier/SupplierList";
import AddSupplierPage from '../features/supplier/AddSupplierPage';
import EditSupplierPage from "../features/supplier/EditSupplierPage";
import InventoryList from "../features/inventory/InventoryList";
import StockAdjustment from "../features/inventory/StockAdjustment";
import LowStockProdcutList from "../features/inventory/LowStockProdcutList";
import UserList from "../features/user/userList";
import EditUserPage from "../features/user/EditUserPage";
import AddUserPage from '../features/user/AddUserPage';
import ExpensesPage from "../features/expense/ExpensesPage";
import PaymentPage from "../features/payment/PaymentPage";
import SalesReport from "../features/reports/SalesReport";
import PurchaseReport from "../features/reports/PurchaseReport";
import InventoryReport from "../features/reports/InventoryReport";
import ProfitLossReport from "../features/reports/ProfitLossReport";
import BalanceSheetReport from "../features/financialAccounts/BalanceSheetReport";
import CashFlowReport from "../features/financialAccounts/CashFlowReport";
import TrialBalanceReport from "../features/financialAccounts/TrialBalanceReport";
import PaymentsListPage from "../pages/PaymentsListPage";
import StockInOutReport from "../features/inventory/StockInOutReport";
import CashTransferForm from "../features/payment/CashTransferForm";
import COAPageBootstrap from "../features/financialAccounts/COAPageBootstrap";
import OpeningBalanceForm from "../features/financialAccounts/OpeningBalanceForm";
import ChangePasswordForm from "../features/user/ChangePasswordForm";
import UserManagement from '../features/user/UserManagement';
import { AuthContext } from "../context/AuthContext";
import { Permissions } from "../utils/constants";
import Unauthorized from "../pages/unauthorized";
import FiscalYearList from "../features/fiscalYear/FiscalYearList";
import FiscalYearCreate from "../features/fiscalYear/FiscalYearCreate";
import FiscalYearEdit from "../features/fiscalYear/FiscalYearEdit";

const AppRoutes = () => {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      <Route element={<ProtectedRoute layout={Layout} />}>
        <Route element={<ProtectedRoute permission={Permissions.VIEW_DASHBOARD} />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_PRODUCTS} />}>
          <Route path="/product-list" element={<ProductList />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_SALES} />}>
          <Route path="/sale-list" element={<SaleList />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_CATEGORIES} />}>
          <Route path="/category-list" element={<CategoryList />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.CREATE_SALE} />}>
          <Route path="/new-sales" element={<POSScreen />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.SALE_RETURN} />}>
          <Route path="/sale-return-search" element={<SaleReturnSearch />} />
          <Route path="/sale-return-page/:id" element={<SaleReturnPage />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_CUSTOMERS} />}>
          <Route path="/customer-list" element={<CustomerList />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.MANAGE_PRODUCTS} />}>
          <Route path="/products/add" element={<AddProductPage />} />
          <Route path="/products/edit/:id" element={<EditProductPage />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.MANAGE_ACCOUNTS} />}>
          <Route path="/fiscalyears" element={<FiscalYearList />} />
          <Route path="/fiscalyears/create" element={<FiscalYearCreate />} />
          <Route path="/fiscalyears/edit/:id" element={<FiscalYearEdit />} />
          <Route path="/account-list" element={<AccountList />} />
          <Route path="/account/add" element={<AddAccountPage />} />
          <Route path="/account/edit/:id" element={<EditAccountPage />} />
          <Route path="/expense" element={<ExpensesPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-list" element={<PaymentsListPage />} />
          <Route path="/cash-transfer" element={<CashTransferForm />} />
          <Route path="/coa-page" element={<COAPageBootstrap />} />
          <Route path="/opening-balance-entry" element={<OpeningBalanceForm />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.MANAGE_CATEGORIES} />}>
          <Route path="/add-category" element={<AddCategoryPage />} />
          <Route path="/category/edit/:id" element={<EditCategoryPage />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_CUSTOMERS} />}>
          <Route path="/customer/add" element={<AddCustomerPage />} />
          <Route path="/customer/edit/:id" element={<EditCustomerPage />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.CREATE_PURCHASE} />}>
          <Route path="/new-purchase" element={<Purchase />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_PURCHASES} />}>
          <Route path="/purchase-list" element={<PurchaseList />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.PURCHASE_RETURN} />}>
          <Route path="/purchase-return-page/:id" element={<PurchaseReturn />} />
          <Route path="/purchase-return-search" element={<PurchaseReturnSearch />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_SUPPLIERS} />}>
          <Route path="/supplier-list" element={<SupplierList />} />
          <Route path="/add-Supplier" element={<AddSupplierPage />} />
          <Route path="/supplier/edit/:id" element={<EditSupplierPage />} />
        </Route>
        <Route element={<ProtectedRoute permission={Permissions.MANAGE_USERS} />}>
          <Route path="/user-list" element={<UserList />} />
          <Route path="/user/edit/:id" element={<EditUserPage />} />
          <Route path="/add-user" element={<AddUserPage />} />
          <Route path="/change-passowrd" element={<ChangePasswordForm />} />
          <Route path="/user-management" element={<UserManagement />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.INVENTORY_LIST} />}>
          <Route path="/inventory-list" element={<InventoryList />} />
          <Route path="/low-stock-products" element={<LowStockProdcutList />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.MANAGE_INVENTORY} />}>
          <Route path="/low-stock-products" element={<LowStockProdcutList />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.STOCK_ADJUSTMENT} />}>
          <Route path="/stock-adjustment" element={<StockAdjustment />} />
        </Route>

        <Route element={<ProtectedRoute permission={Permissions.VIEW_REPORTS} />}>
          <Route path="/sales-report" element={<SalesReport />} />
          <Route path="/purchases-report" element={<PurchaseReport />} />
          <Route path="/inventory-report" element={<InventoryReport />} />
          <Route path="/profit-loss-report" element={<ProfitLossReport />} />
          <Route path="/balance-sheet-report" element={<BalanceSheetReport />} />
          <Route path="/cash-flow-report" element={<CashFlowReport />} />
          <Route path="/trial-balance-report" element={<TrialBalanceReport />} />
          <Route path="/stock-in-out-report" element={<StockInOutReport />} />
        </Route>


      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<LoginPage />} />
      <Route path="*" element={<NotFound />} />
      <Route path="*/*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

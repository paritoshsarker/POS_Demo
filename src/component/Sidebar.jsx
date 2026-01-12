// src/components/Sidebar.jsx
import { Link } from "react-router-dom";
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useSelector } from "react-redux";
import { hasPermission } from "../utils/hasPermission";
import { Permissions } from "../utils/constants";

export default function Sidebar() {
  const { user } = useContext(AuthContext);
  const permissions = useSelector((state) => state.auth.permissions);
  const IsShowMenu = (requiredPermission) => {
    if (hasPermission(permissions, requiredPermission))
      return true;
    else
      return false;
  }


  return (
    <>
      <div id="layoutSidenav_nav">
        <nav className="sb-sidenav accordion sb-sidenav-dark" id="sidenavAccordion">
          <div className="sb-sidenav-menu">
            <div className="nav">
              {IsShowMenu(Permissions.VIEW_DASHBOARD) &&
                <Link className="nav-link" to="/dashboard">
                  <div className="sb-nav-link-icon"><i className="fas fa-tachometer-alt"></i></div>
                  Dashboard
                </Link>
              }

              {IsShowMenu(Permissions.MANAGE_PRODUCTS) &&
                <>
                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseCatalog" aria-expanded="false" aria-controls="collapseLayouts">
                    <div className="sb-nav-link-icon"><i className="fas fa-columns"></i></div>
                    Product
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapseCatalog" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      <Link className="nav-link" to="/product-list">Manage Products</Link>
                      {IsShowMenu(Permissions.MANAGE_CATEGORIES) &&
                        <Link className="nav-link" to="/category-list">Manage Category</Link>
                      }
                    </nav>
                  </div>
                </>
              }
              {IsShowMenu(Permissions.MANAGE_SALES) &&
                <>
                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseSale" aria-expanded="false" aria-controls="collapseLayouts">
                    <div className="sb-nav-link-icon"><i className="fas fa-columns"></i></div>
                    Sale
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapseSale" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      {IsShowMenu(Permissions.MANAGE_SALES) &&
                        <Link className="nav-link" to="/new-sales">New Sale</Link>
                      }
                      <Link className="nav-link" to="/sale-list">Sale List</Link>
                      {IsShowMenu(Permissions.SALE_RETURN) &&
                        <Link className="nav-link" to="/sale-return-search">Sale Return</Link>
                      }
                    </nav>
                  </div>
                </>
              }
              {IsShowMenu(Permissions.MANAGE_PURCHASES) &&
                <>

                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapsePurchase" aria-expanded="false" aria-controls="collapseLayouts">
                    <div className="sb-nav-link-icon"><i className="fas fa-columns"></i></div>
                    Purchase
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapsePurchase" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      {IsShowMenu(Permissions.CREATE_PURCHASE) &&
                        <Link className="nav-link" to="/new-purchase">New Purchase</Link>
                      }
                      <Link className="nav-link" to="/purchase-list">Purchase List</Link>
                      {IsShowMenu(Permissions.PURCHASE_RETURN) &&
                        <Link className="nav-link" to="/purchase-return-search">Purchase Return</Link>
                      }
                    </nav>
                  </div>
                </>
              }
              {IsShowMenu(Permissions.MANAGE_INVENTORY) &&
                <>

                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseInventory" aria-expanded="false" aria-controls="collapseLayouts">
                    <div className="sb-nav-link-icon"><i className="fas fa-columns"></i></div>
                    Manage Inventory
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapseInventory" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      {IsShowMenu(Permissions.INVENTORY_LIST) &&
                        <>
                          <Link className="nav-link" to="/inventory-list">Inventory List</Link>
                          <Link className="nav-link" to="/low-stock-products">Low Stock Alerts</Link>
                        </>
                      }
                      {IsShowMenu(Permissions.STOCK_ADJUSTMENT) &&
                        <Link className="nav-link" to="/stock-adjustment">Stock Adjustment</Link>
                      }
                      <Link className="nav-link" to="/stock-in-out-report">Stock In-Out Report</Link>
                    </nav>
                  </div>
                </>}
              {IsShowMenu(Permissions.MANAGE_ACCOUNTS) &&
                <>

                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapsePages" aria-expanded="false" aria-controls="collapsePages">
                    <div className="sb-nav-link-icon"><i className="fas fa-book-open"></i></div>
                    Accounting
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapsePages" aria-labelledby="headingTwo" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      <Link className="nav-link" to="/fiscalyears">Fiscal Year</Link>
                      <Link className="nav-link" to="/opening-balance-entry">Opening Balance</Link>
                      <Link className="nav-link" to="/coa-page">Chart of Accounts</Link>
                      <Link className="nav-link" to="/payment">Payment Entry</Link>
                      <Link className="nav-link" to="/cash-transfer">Cash Transfer</Link>
                      <Link className="nav-link" to="/payment-list">Payment List</Link>
                      <Link className="nav-link" to="/balance-sheet-report">Balance Sheet</Link>
                      <Link className="nav-link" to="/cash-flow-report">Cash Flow</Link>
                      <Link className="nav-link" to="/trial-balance-report">Trial Balance</Link>
                      <Link className="nav-link" to="/profit-loss-report">Profit & Loss</Link>
                    </nav>
                  </div>
                </>}
              {IsShowMenu(Permissions.MANAGE_CUSTOMERS) &&
                <Link className="nav-link" to="/customer-list">
                  <div className="sb-nav-link-icon"><i className="fas fa-chart-area"></i></div>
                  Manage Customers
                </Link>
              }
              {IsShowMenu(Permissions.MANAGE_SUPPLIERS) &&
                <Link className="nav-link" to="/Supplier-list">
                  <div className="sb-nav-link-icon"><i className="fas fa-table"></i></div>
                  Manage Suppliers
                </Link>
              }
              {/*               <Link className="nav-link" to="/user-list">
                <div className="sb-nav-link-icon"><i className="fas fa-table"></i></div>
                Manage Users
              </Link> */}
              {IsShowMenu(Permissions.MANAGE_USERS) &&
                <Link className="nav-link" to="/user-management">
                  <div className="sb-nav-link-icon"><i className="fas fa-table"></i></div>
                  Manage Users
                </Link>
              }
              {IsShowMenu(Permissions.VIEW_REPORTS) &&
                <>

                  <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseReport" aria-expanded="false" aria-controls="collapsePages">
                    <div className="sb-nav-link-icon"><i className="fas fa-book-open"></i></div>
                    Reports
                    <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                  </a>
                  <div className="collapse" id="collapseReport" aria-labelledby="headingTwo" data-bs-parent="#sidenavAccordion">
                    <nav className="sb-sidenav-menu-nested nav">
                      <Link className="nav-link" to="/sales-report">Sales Reports</Link>
                      <Link className="nav-link" to="/purchases-report">Purchase Reports</Link>
                      <Link className="nav-link" to="/inventory-report">Inventory Reports</Link>
                      <Link className="nav-link" to="/profit-loss-report">Profit & Loss</Link>
                    </nav>
                  </div>
                </>}
            </div>
          </div>
          <div className="sb-sidenav-footer">
            <div className="small">Logged in as:</div>
            {user.username}
          </div>
        </nav>
      </div>
    </>
  );
}

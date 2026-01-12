import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import MonthlyRevenueChart from "./MonthlyRevenueChart";
import SalesByCategoryChart from "./SalesByCategoryChart";
// ⬇️ Import required parts of Chart.js
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

// ⬇️ Register them
ChartJS.register(ArcElement, Tooltip, Legend);


const Dashboard = () => {
  const [salesData, setSalesData] = useState({
    totalSalesToday: 0,
    totalSalesThisMonth: 0,
    totalSalesThisYear: 0,
  });

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const { data } = await axiosInstance.get("/FinancialAccount/GetSalesSummary");
        setSalesData(data);
      } catch (error) {
        console.error("Failed to fetch SalesData:", error);
      }
    };

    fetchSalesData();
  }, []);

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Dashboard</h1>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card text-bg-primary h-100">
            <div className="card-body">
              <h5 className="card-title">Total Sales Today</h5>
              <h2 className="card-text">
                ${salesData.totalSalesToday.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-success h-100">
            <div className="card-body">
              <h5 className="card-title">Total Sales This Month</h5>
              <h2 className="card-text">
                ${salesData.totalSalesThisMonth.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Total Sales This Year</h5>
              <h2 className="card-text">
                ${salesData.totalSalesThisYear.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
              <SalesByCategoryChart/>
        </div>
        <div className="col-xl-6">
              <MonthlyRevenueChart/>
          </div>
        </div>
      </div>
  );
};

export default Dashboard;

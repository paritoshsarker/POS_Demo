import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import axiosInstance from "../api/axiosInstance";

const SalesByCategoryChart = () => {
  const [chartData, setChartData] = useState(null);
// Get today's date
const today = new Date();

// Start of current month
const startDate = new Date(today.getFullYear(), today.getMonth(), 1);

// End date = today
const endDate = new Date(today);
endDate.setDate(today.getDate() + 1);

// Convert to YYYY-MM-DD string (for API query)
const formatDate = (date) => date.toISOString().split("T")[0];

const startDateStr = formatDate(startDate);
const endDateStr = formatDate(endDate);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axiosInstance.get(`/FinancialAccount/GetSalesByCategory?startDate=${startDateStr}&endDate=${endDateStr}`);
        
        const labels = data.map(item => item.categoryName);
        const values = data.map(item => item.totalSales);

        setChartData({
          labels,
          datasets: [
            {
              label: "Sales by Category",
              data: values,
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
                "#9966FF",
                "#FF9F40",
              ],
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching chart data:", error);
      }
    };

    fetchData();
  }, []);

  if (!chartData) return <p>Loading...</p>;

  return (
    <div className="card">
      <div className="card-header">Sales by Category(This Month)</div>
      <div className="card-body">
        <Pie data={chartData} />
      </div>
    </div>
  );
};

export default SalesByCategoryChart;

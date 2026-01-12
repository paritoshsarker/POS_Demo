import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import axiosInstance from "../api/axiosInstance";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MonthlyRevenueChart = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axiosInstance.get("/FinancialAccount/GetMonthlyRevenue/"+new Date().getFullYear());

        const labels = data.map((item) => item.monthName); // e.g., "2025-01"
        const revenues = data.map((item) => item.revenue);

        setChartData({
          labels,
          datasets: [
            {
              label: "Monthly Revenue",
              data: revenues,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Failed to fetch monthly revenue:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="card">
      <div className="card-header">Monthly Revenue</div>
      <div className="card-body">
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { position: "top" },
              title: { display: false },
            },
          }}
        />
      </div>
      </div>
  );
};

export default MonthlyRevenueChart;

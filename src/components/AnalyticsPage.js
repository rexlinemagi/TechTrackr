import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const initialChartData = { labels: [], datasets: [] };

function AnalyticsPage() {
  const [moodChartData, setMoodChartData] = useState(initialChartData);
  const [techChartData, setTechChartData] = useState(initialChartData);
  const [dailyChartData, setDailyChartData] = useState(initialChartData); // State for daily entries

  useEffect(() => {
    axios.get('http://localhost:3001/api/entries/analytics-summary')
      .then(response => {
        const { moodBreakdown, technologyUsage, dailyEntries } = response.data;

        if (moodBreakdown) {
          setMoodChartData({
            labels: moodBreakdown.map(item => item.mood || 'Unknown'),
            datasets: [{
              data: moodBreakdown.map(item => item.count),
              backgroundColor: ['#10b981', '#3b82f6', '#6b7280', '#f59e0b', '#ef4444', '#8b5cf6'],
            }]
          });
        }

        if (technologyUsage) {
          const techLabels = Object.keys(technologyUsage);
          const techCounts = Object.values(technologyUsage);
          setTechChartData({
            labels: techLabels,
            datasets: [{
              label: 'Usage Count',
              data: techCounts,
              backgroundColor: ['#61dafb', '#f7df1e', '#1572b6', '#339933', '#3178c6', '#3776ab', '#ff6b6b', '#4ecdc4'],
            }]
          });
        }

        if (dailyEntries) {
          setDailyChartData({
            labels: dailyEntries.map(item => new Date(item.day_label).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
              label: 'Entries',
              data: dailyEntries.map(item => item.count),
              borderColor: 'var(--primary)',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              tension: 0.4
            }]
          });
        }
      })
      .catch(error => {
        console.error("Error fetching analytics summary:", error);
      });
  }, []);
  
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="welcome-header">Analytics</h1>
          <p className="welcome-text">Visualize your learning progress</p>
        </div>
      </div>
      
      <div className="analytics-grid">
        <div className="card">
          <h3 className="card-header">Entries Per Day (Last 7 Days)</h3>
          <div className="chart-container">
            <Line data={dailyChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
        
        <div className="card">
          <h3 className="card-header">Mood Breakdown</h3>
          <div className="chart-container">
            <Doughnut data={moodChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' }} }} />
          </div>
        </div>
        
        <div className="card">
          <h3 className="card-header">Technology Usage</h3>
          <div className="chart-container">
            <Bar data={techChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }} }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
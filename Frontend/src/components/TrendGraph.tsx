import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

interface ConsumptionEntry {
  timestamp: Date;
  quantity: number;
}

interface TrendGraphProps {
  data: ConsumptionEntry[];
}

export function TrendGraph({ data }: TrendGraphProps) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  
  useEffect(() => {
    if (!chartRef.current) return;
    
    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;
    
    // Group data by date and sum quantities
    const dailyData = data.reduce((acc, entry) => {
      const dateStr = entry.timestamp.toLocaleDateString();
      if (!acc[dateStr]) {
        acc[dateStr] = 0;
      }
      acc[dateStr] += entry.quantity;
      return acc;
    }, {});
    
    // Get the last 7 days of data
    const dates = Object.keys(dailyData).sort().slice(-7);
    const quantities = dates.map(date => dailyData[date]);
    
    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: dates.map(date => new Date(date).toLocaleDateString('en-US', { weekday: 'short' })),
        datasets: [{
          label: 'Cigarettes',
          data: quantities,
          backgroundColor: 'rgba(244, 63, 94, 0.7)',
          borderColor: 'rgb(244, 63, 94)',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          }
        }
      }
    });
    
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);
  
  return (
    <div className="h-64 w-full">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

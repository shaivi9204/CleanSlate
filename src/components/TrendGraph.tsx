import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
interface TrendGraphProps {
  data: number[];
}
export function TrendGraph({
  data
}: TrendGraphProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);
  useEffect(() => {
    if (!chartRef.current) return;
    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: days,
        datasets: [{
          label: 'Nicotine Consumption',
          data: data,
          borderColor: 'rgb(14, 165, 233)',
          backgroundColor: 'rgba(186, 230, 253, 0.4)',
          borderWidth: 3,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: 'rgb(14, 165, 233)',
          pointBorderColor: 'white',
          pointRadius: 6,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            titleColor: '#6B7280',
            bodyColor: '#111827',
            borderColor: 'rgba(203, 213, 225, 0.5)',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 12,
            displayColors: false,
            titleFont: {
              size: 14,
              family: "'Inter', sans-serif"
            },
            bodyFont: {
              size: 14,
              family: "'Inter', sans-serif"
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(243, 244, 246, 0.8)'
            },
            ticks: {
              precision: 0,
              font: {
                family: "'Inter', sans-serif"
              },
              color: '#6B7280'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: {
                family: "'Inter', sans-serif"
              },
              color: '#6B7280'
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
  return <div className="w-full h-64">
      <canvas ref={chartRef} />
    </div>;
}
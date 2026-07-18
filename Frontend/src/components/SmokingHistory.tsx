import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { CheckCircleIcon, XCircleIcon } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: Date;
  brand: string;
  quantity: number;
  nicotineContent: number;
  notes?: string;
}

interface SmokingHistoryProps {
  logs: LogEntry[];
}

export function SmokingHistory({ logs }: SmokingHistoryProps) {
  if (logs.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 text-center">
        <p className="text-gray-500">No cigarette consumption logged yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nicotine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {logs.map(log => (
              <tr key={log.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.brand}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.nicotineContent.toFixed(1)} mg</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.notes || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

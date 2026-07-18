import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Trash2Icon, EditIcon } from 'lucide-react';
import { ConsumptionEntry } from './DashboardContent';
interface SmokingHistoryProps {
  entries: ConsumptionEntry[];
  onDelete: (id: string) => void;
}
export function SmokingHistory({
  entries,
  onDelete
}: SmokingHistoryProps) {
  if (entries.length === 0) {
    return <div className="text-center py-8 text-gray-500">
        No entries yet. Log your first cigarette above.
      </div>;
  }
  return <div className="overflow-hidden rounded-2xl border border-gray-100">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Brand
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Nicotine
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {entries.map(entry => {
            const totalNicotine = entry.quantity * entry.nicotineContent;
            return <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-700">
                      {entry.brand}
                    </div>
                    <div className="text-xs text-gray-500">
                      {entry.nicotineContent} mg per cigarette
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {formatDistanceToNow(entry.timestamp, {
                  addSuffix: true
                })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {entry.quantity}{' '}
                    {entry.quantity === 1 ? 'cigarette' : 'cigarettes'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-medium rounded-full bg-sky-50 text-sky-700">
                      {totalNicotine.toFixed(1)} mg
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="p-1 rounded-lg hover:bg-pink-50 transition-colors">
                        <EditIcon size={16} className="text-gray-500 hover:text-pink-500" />
                      </button>
                      <button onClick={() => onDelete(entry.id)} className="p-1 rounded-lg hover:bg-pink-50 transition-colors">
                        <Trash2Icon size={16} className="text-gray-500 hover:text-pink-500" />
                      </button>
                    </div>
                  </td>
                </tr>;
          })}
          </tbody>
        </table>
      </div>
    </div>;
}
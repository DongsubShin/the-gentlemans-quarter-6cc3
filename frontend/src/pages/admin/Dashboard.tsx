import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { bookingService } from '../../services/api/booking.service';
import { 
  Users, 
  CalendarCheck, 
  TrendingUp, 
  Clock 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { data: bookings } = useQuery({
    queryKey: ['bookings', 'today'],
    queryFn: () => bookingService.getBookings({ date: new Date().toISOString() })
  });

  const stats = [
    { label: 'Total Bookings', value: bookings?.length || 0, icon: CalendarCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Waitlist', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'New Clients', value: '4', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Revenue', value: '£420', icon: TrendingUp, color: 'text-[#ED1C24]', bg: 'bg-red-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-lg", stat.bg, stat.color)}>
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Today's Appointments</h3>
            <button className="text-sm text-[#ED1C24] font-medium hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">Client</th>
                  <th className="px-6 py-4 font-semibold">Service</th>
                  <th className="px-6 py-4 font-semibold">Time</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings?.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{booking.client?.firstName} {booking.client?.lastName}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{booking.service?.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(booking.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 capitalize">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-800 mb-6">Live Queue</h3>
          <div className="space-y-4">
            {/* Placeholder for Live Queue items */}
            {[1, 2, 3].map((pos) => (
              <div key={pos} className="flex items-center gap-4 p-3 rounded-lg border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                  {pos}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">John Doe</p>
                  <p className="text-xs text-slate-500">Skin Fade • 15m left</p>
                </div>
                <button className="text-[#ED1C24] p-1 hover:bg-red-50 rounded">
                  <Scissors size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
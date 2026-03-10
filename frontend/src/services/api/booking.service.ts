import api from './axios.instance';
import { Booking, Service, QueueEntry } from '../../types';

export const bookingService = {
  getServices: () => api.get<Service[]>('/services').then(res => res.data),
  
  getBookings: (params?: any) => api.get<Booking[]>('/bookings', { params }).then(res => res.data),
  
  createBooking: (data: Partial<Booking>) => api.post<Booking>('/bookings', data).then(res => res.data),
  
  getLiveQueue: () => api.get<QueueEntry[]>('/queue/live').then(res => res.data),
  
  joinQueue: (data: { clientName: string; serviceId: string; phone: string }) => 
    api.post<QueueEntry>('/queue/join', data).then(res => res.data),
};
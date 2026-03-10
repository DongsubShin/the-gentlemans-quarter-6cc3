export type UserRole = 'admin' | 'barber' | 'client';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  category: string;
}

export interface Booking {
  id: string;
  clientId: string;
  serviceId: string;
  barberId: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
  client?: User;
  service?: Service;
}

export interface QueueEntry {
  id: string;
  clientId?: string;
  clientName: string;
  serviceId: string;
  position: number;
  estimatedWaitTime: number;
  status: 'waiting' | 'in-progress' | 'completed';
  createdAt: string;
}
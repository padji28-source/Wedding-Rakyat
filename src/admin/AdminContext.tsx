import React, { createContext, useContext, useState, ReactNode } from 'react';
import { packages as defaultPackages } from '../data';

export type Package = typeof defaultPackages[0] & { images?: string[] };

export type Promo = {
  id: number;
  code: string;
  discount: string;
  type: 'percentage' | 'fixed';
  maxUses: number;
  used: number;
  validUntil: string;
  status: 'active' | 'exhausted';
};

export type Booking = {
  id: string;
  client: string;
  package: string;
  date: string;
  status: 'pending_dp' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  amountString: string;
};

type AdminContextType = {
  packages: Package[];
  setPackages: React.Dispatch<React.SetStateAction<Package[]>>;
  promos: Promo[];
  setPromos: React.Dispatch<React.SetStateAction<Promo[]>>;
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [packages, setPackagesOrig] = useState<Package[]>([]);
  const [promos, setPromosOrig] = useState<Promo[]>([]);
  const [bookings, setBookingsOrig] = useState<Booking[]>([]);

  React.useEffect(() => {
    fetch('/api/packages').then(res => res.json()).then(setPackagesOrig).catch(console.error);
    fetch('/api/promos').then(res => res.json()).then(setPromosOrig).catch(console.error);
    fetch('/api/bookings').then(res => res.json()).then(setBookingsOrig).catch(console.error);
  }, []);

  const setPackages = (newVal: React.SetStateAction<Package[]>) => {
    setPackagesOrig(prev => {
      const updated = typeof newVal === 'function' ? (newVal as (prev: Package[]) => Package[])(prev) : newVal;
      fetch('/api/packages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
      return updated;
    });
  };

  const setPromos = (newVal: React.SetStateAction<Promo[]>) => {
    setPromosOrig(prev => {
      const updated = typeof newVal === 'function' ? (newVal as (prev: Promo[]) => Promo[])(prev) : newVal;
      fetch('/api/promos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
      return updated;
    });
  };

  const setBookings = (newVal: React.SetStateAction<Booking[]>) => {
    setBookingsOrig(prev => {
      const updated = typeof newVal === 'function' ? (newVal as (prev: Booking[]) => Booking[])(prev) : newVal;
      fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
      return updated;
    });
  };

  return (
    <AdminContext.Provider value={{ packages, setPackages, promos, setPromos, bookings, setBookings }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

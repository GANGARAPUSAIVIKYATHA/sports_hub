import React, { createContext, useContext, useState, ReactNode } from 'react';

export type PaymentStatus = 'pending' | 'approved' | 'rejected';

export interface Player {
  id: string;
  name: string;
  email: string;
  sport: string;
  coach: string;
  payment: PaymentStatus;
  joinDate: string;
  attendance?: string;
  phone?: string;
  screenshot?: string;
}

export interface Coach {
  id: string;
  name: string;
  sport: string;
  contact: string;
  players: number;
}

export interface UpdateMsg {
  id: string;
  coach: string;
  message: string;
  time: string;
  type: 'schedule' | 'announcement' | 'alert' | 'report';
}

interface DataContextType {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  coaches: Coach[];
  setCoaches: React.Dispatch<React.SetStateAction<Coach[]>>;
  updates: UpdateMsg[];
  setUpdates: React.Dispatch<React.SetStateAction<UpdateMsg[]>>;
  addPlayer: (p: Omit<Player, 'id' | 'joinDate' | 'payment' | 'coach'>) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};

const INITIAL_COACHES: Coach[] = [
  { id: 'c1', name: 'Coach Mike', sport: 'Football', contact: 'mike@sport.com', players: 12 },
  { id: 'c2', name: 'Coach Sarah', sport: 'Basketball', contact: 'sarah@sport.com', players: 8 },
  { id: 'c3', name: 'Coach Raj', sport: 'Cricket', contact: 'raj@sport.com', players: 15 },
];

const INITIAL_PLAYERS: Player[] = [
  { id: '1', name: 'John Doe', email: 'john@mail.com', phone: '9876543210', sport: 'Football', coach: 'Coach Mike', payment: 'approved', joinDate: '2024-01-15', attendance: '85%', screenshot: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop' },
  { id: '2', name: 'Jane Smith', email: 'jane@mail.com', phone: '9876543211', sport: 'Basketball', coach: 'Coach Sarah', payment: 'approved', joinDate: '2024-02-01', attendance: '92%', screenshot: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop' },
  { id: '3', name: 'Raj Kumar', email: 'raj@mail.com', phone: '9876543212', sport: 'Cricket', coach: 'Coach Raj', payment: 'rejected', joinDate: '2024-01-20', attendance: '40%', screenshot: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop' },
];

const INITIAL_UPDATES: UpdateMsg[] = [
  { id: '1', coach: 'Coach Mike', message: 'Practice at 6 AM tomorrow - Football ground', time: '2 hours ago', type: 'schedule' },
  { id: '2', coach: 'Coach Sarah', message: 'Bring your own water bottles from Monday', time: '1 day ago', type: 'announcement' },
  { id: '3', coach: 'Coach Mike', message: 'Tournament selections next week', time: '3 days ago', type: 'alert' },
];

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [coaches, setCoaches] = useState<Coach[]>(INITIAL_COACHES);
  const [updates, setUpdates] = useState<UpdateMsg[]>(INITIAL_UPDATES);

  const addPlayer = (p: Omit<Player, 'id' | 'joinDate' | 'payment' | 'coach'>) => {
    const newPlayer: Player = {
      ...p,
      id: Date.now().toString(),
      payment: 'pending',
      coach: '',
      joinDate: new Date().toISOString().split('T')[0],
      attendance: '0%'
    };
    setPlayers([newPlayer, ...players]);
  };

  return (
    <DataContext.Provider value={{ players, setPlayers, coaches, setCoaches, updates, setUpdates, addPlayer }}>
      {children}
    </DataContext.Provider>
  );
};

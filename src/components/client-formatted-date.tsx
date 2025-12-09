'use client';
import { useState, useEffect } from 'react';

export function ClientFormattedDate({ date }: { date: Date | string }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    // This code runs only on the client, after hydration
    setFormattedDate(new Date(date).toLocaleString());
  }, [date]);

  if (!formattedDate) {
    // You can return a placeholder or null during server-render and initial client-render
    return null; 
  }

  return <>{formattedDate}</>;
}

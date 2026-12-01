import { useEffect, useState } from 'react';

function formatIST() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function useBangaloreTime() {
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const id = setInterval(() => setTime(formatIST()), 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

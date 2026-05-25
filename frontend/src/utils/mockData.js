export const categories = [
  { name: 'Food', icon: '🍔', spent: 4200, limit: 7000, color: '#F6D6DD' },
  { name: 'Transport', icon: '🚕', spent: 1800, limit: 3500, color: '#BFD2F5' },
  { name: 'Shopping', icon: '🛍', spent: 2500, limit: 5000, color: '#DCCFC1' },
  { name: 'Rent', icon: '🏠', spent: 18000, limit: 18000, color: '#FAF5F0' },
  { name: 'Entertainment', icon: '🎬', spent: 1300, limit: 3000, color: '#F6D6DD' },
  { name: 'Work', icon: '💻', spent: 900, limit: 2500, color: '#BFD2F5' },
  { name: 'Health', icon: '💊', spent: 1200, limit: 4000, color: '#DCCFC1' },
  { name: 'Education', icon: '📚', spent: 2100, limit: 4500, color: '#FAF5F0' }
];

export const lineData = [
  { month: 'Jan', spending: 18200, income: 52000 },
  { month: 'Feb', spending: 21400, income: 54000 },
  { month: 'Mar', spending: 19700, income: 54000 },
  { month: 'Apr', spending: 23800, income: 56500 },
  { month: 'May', spending: 20500, income: 58000 },
  { month: 'Jun', spending: 22600, income: 59000 }
];

export const weeklyData = [
  { day: 'Mon', amount: 1800 },
  { day: 'Tue', amount: 1200 },
  { day: 'Wed', amount: 2400 },
  { day: 'Thu', amount: 900 },
  { day: 'Fri', amount: 3100 },
  { day: 'Sat', amount: 2100 },
  { day: 'Sun', amount: 1500 }
];

export const sampleTransactions = [
  { _id: '1', title: 'Cafe date', category: 'Food', date: '2026-05-23', amount: 850, paymentType: 'UPI', icon: '🍰' },
  { _id: '2', title: 'Metro card top-up', category: 'Transport', date: '2026-05-22', amount: 600, paymentType: 'Card', icon: '🚕' },
  { _id: '3', title: 'Linen dress', category: 'Shopping', date: '2026-05-19', amount: 2400, paymentType: 'Card', icon: '🛍' },
  { _id: '4', title: 'Design course', category: 'Education', date: '2026-05-15', amount: 2100, paymentType: 'UPI', icon: '📚' }
];

export const goals = [
  { _id: 'g1', title: 'Vacation Fund', targetAmount: 120000, currentAmount: 68500, emoji: '✈️' },
  { _id: 'g2', title: 'New Laptop', targetAmount: 160000, currentAmount: 92000, emoji: '💻' },
  { _id: 'g3', title: 'Emergency Savings', targetAmount: 300000, currentAmount: 178000, emoji: '🌸' }
];

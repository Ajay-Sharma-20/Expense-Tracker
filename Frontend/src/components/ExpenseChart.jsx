import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const ExpenseChart = ({ transactions }) => {
  // Aggregate expenses by category
  const expenseData = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => {
      const existing = acc.find((item) => item.category === curr.category);
      const amount = parseFloat(curr.amount);
      if (existing) {
        existing.amount += amount;
      } else {
        acc.push({ category: curr.category, amount });
      }
      return acc;
    }, []);

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm mb-8">
      <h3 className="text-base font-bold text-slate-800 mb-1">Expense Distribution</h3>
      <p className="text-xs text-slate-400 mb-6">Spending breakdown by category</p>

      {expenseData.length > 0 ? (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={expenseData}>
              <XAxis dataKey="category" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip 
                formatter={(value) => [`₹${value}`, 'Amount']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
              />
              <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                {expenseData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-40 flex items-center justify-center text-xs text-slate-400">
          No expense entries logged yet to visualize.
        </div>
      )}
    </div>
  );
};

export default ExpenseChart;
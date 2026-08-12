import React from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

const SummaryCards = ({ summary }) => {
  const { totalIncome = 0, totalExpense = 0, netBalance = 0 } = summary || {};

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
      {/* Total Income */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Income</p>
          <h3 className="text-2xl font-bold text-emerald-600 mt-1">₹{totalIncome.toLocaleString()}</h3>
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
          <ArrowUpRight className="w-6 h-6" />
        </div>
      </div>

      {/* Total Expenses */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Expenses</p>
          <h3 className="text-2xl font-bold text-rose-600 mt-1">₹{totalExpense.toLocaleString()}</h3>
        </div>
        <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100">
          <ArrowDownRight className="w-6 h-6" />
        </div>
      </div>

      {/* Net Balance */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Net Balance</p>
          <h3 className={`text-2xl font-bold mt-1 ${netBalance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
            ₹{netBalance.toLocaleString()}
          </h3>
        </div>
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
          <Wallet className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
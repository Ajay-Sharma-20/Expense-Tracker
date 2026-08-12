import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import ExpenseChart from '../components/ExpenseChart';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import { fetchTransactions, createTransaction, updateTransaction, deleteTransaction } from '../services/api';
import { Plus } from 'lucide-react';

const Dashboard = ({ onLogout }) => {
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, netBalance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const loadData = async () => {
    try {
      const res = await fetchTransactions();
      setSummary(res.data.summary);
      setTransactions(res.data.transactions);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveTransaction = async (formData) => {
    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction.id, formData);
      } else {
        await createTransaction(formData);
      }
      setIsModalOpen(false);
      setEditingTransaction(null);
      loadData();
    } catch (err) {
      console.error('Error saving transaction:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id);
        loadData();
      } catch (err) {
        console.error('Error deleting transaction:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-12">
      <Navbar user={user} onLogout={onLogout} />

      <main className="max-w-6xl mx-auto px-6 pt-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Financial Dashboard</h1>
            <p className="text-xs text-slate-400 mt-0.5">Track your income and optimize your expenses</p>
          </div>
          <button
            onClick={() => { setEditingTransaction(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Transaction</span>
          </button>
        </div>

        <SummaryCards summary={summary} />
        <ExpenseChart transactions={transactions} />
        <TransactionTable
          transactions={transactions}
          onEdit={(t) => { setEditingTransaction(t); setIsModalOpen(true); }}
          onDelete={handleDelete}
        />
      </main>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTransaction(null); }}
        onSubmit={handleSaveTransaction}
        editingTransaction={editingTransaction}
      />
    </div>
  );
};

export default Dashboard;
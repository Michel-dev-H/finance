
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Transaction, Category } from '../types';
import { formatCurrency, getMonthName } from '../utils/formatters';
import { CATEGORIES } from '../constants';
import { ArrowUpCircle, ArrowDownCircle, Wallet, AlertCircle } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  budget: number;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, budget }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyData = useMemo(() => {
    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
  }, [transactions, currentMonth, currentYear]);

  const stats = useMemo(() => {
    const income = monthlyData.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = monthlyData.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const total = income - expense;
    return { income, expense, total };
  }, [monthlyData]);

  const chartData = useMemo(() => {
    const categoryTotals: Record<string, number> = {};
    monthlyData.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.categoryId] = (categoryTotals[t.categoryId] || 0) + t.amount;
    });

    return Object.entries(categoryTotals).map(([id, value]) => {
      const category = CATEGORIES.find(c => c.id === id);
      return {
        name: category?.name || 'Outros',
        value,
        color: category?.color || '#cbd5e1'
      };
    });
  }, [monthlyData]);

  const budgetUsage = (stats.expense / budget) * 100;
  const isBudgetWarning = budgetUsage >= 80;

  return (
    <div className="flex flex-col gap-6 pb-20">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold">Resumo</h1>
          <p className="text-slate-500 text-sm">{getMonthName(currentMonth)} {currentYear}</p>
        </div>
      </header>

      {/* Main Balance Card */}
      <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/20">
        <div className="flex items-center gap-2 opacity-80 mb-1">
          <Wallet size={16} />
          <span className="text-sm font-medium">Saldo Atual</span>
        </div>
        <h2 className="text-3xl font-bold">{formatCurrency(stats.total)}</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
          <div className="flex items-center gap-2 text-income mb-1">
            <ArrowUpCircle size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Receitas</span>
          </div>
          <p className="text-lg font-bold">{formatCurrency(stats.income)}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
          <div className="flex items-center gap-2 text-expense mb-1">
            <ArrowDownCircle size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Despesas</span>
          </div>
          <p className="text-lg font-bold">{formatCurrency(stats.expense)}</p>
        </div>
      </div>

      {/* Budget Bar */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm">Meta de Gastos</h3>
            {isBudgetWarning && <AlertCircle size={16} className="text-amber-500 animate-pulse" />}
          </div>
          <span className="text-xs text-slate-500">{Math.min(100, Math.round(budgetUsage))}%</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${isBudgetWarning ? 'bg-amber-500' : 'bg-primary'}`} 
            style={{ width: `${Math.min(100, budgetUsage)}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
          <span>{formatCurrency(stats.expense)} consumidos</span>
          <span>Limite: {formatCurrency(budget)}</span>
        </div>
      </div>

      {/* Chart Section */}
      {chartData.length > 0 ? (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
          <h3 className="font-semibold text-sm mb-4">Gastos por Categoria</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    backgroundColor: 'rgba(255,255,255,0.9)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {chartData.map((entry, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-[10px] text-slate-500 truncate">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-slate-100 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center">
          <p className="text-sm text-slate-400">Nenhum gasto registrado este mês</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

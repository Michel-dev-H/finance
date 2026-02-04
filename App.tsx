
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  History as HistoryIcon, 
  Settings as SettingsIcon, 
  Plus,
  Download,
  Trash2
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import History from './components/History';
import TransactionForm from './components/TransactionForm';
import ThemeToggle from './components/ThemeToggle';
import { Transaction, UserSettings } from './types';
import { CATEGORIES } from './constants';
import { formatCurrency } from './utils/formatters';

const App: React.FC = () => {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'settings'>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved) : { monthlyBudget: 2000, theme: 'light' };
  });
  const [isFormOpen, setIsFormOpen] = useState(false);

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // --- HANDLERS ---
  const addTransaction = useCallback((data: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID()
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setIsFormOpen(false);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const exportToCSV = () => {
    const headers = ['Data', 'Descricao', 'Valor', 'Tipo', 'Categoria'];
    const rows = transactions.map(t => [
      t.date,
      t.description,
      t.amount.toString().replace('.', ','),
      t.type === 'income' ? 'Receita' : 'Despesa',
      CATEGORIES.find(c => c.id === t.categoryId)?.name || 'Outros'
    ]);

    const csvContent = [
      headers.join(';'),
      ...rows.map(r => r.join(';'))
    ].join('\n');

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `financepro_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearAllData = () => {
    if (confirm('Tem certeza que deseja apagar TODOS os seus dados? Esta ação é irreversível.')) {
      setTransactions([]);
      alert('Dados removidos com sucesso.');
    }
  };

  return (
    <div className="min-h-screen pb-24 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={18} />
          </div>
          <span className="font-bold text-lg tracking-tight">FinancePro</span>
        </div>
        <ThemeToggle 
          theme={settings.theme} 
          setTheme={(theme) => setSettings(s => ({ ...s, theme }))} 
        />
      </header>

      {/* Main Content */}
      <main className="px-6 py-4 max-w-lg mx-auto">
        {activeTab === 'dashboard' && (
          <Dashboard transactions={transactions} budget={settings.monthlyBudget} />
        )}
        
        {activeTab === 'history' && (
          <History transactions={transactions} onDelete={deleteTransaction} />
        )}

        {activeTab === 'settings' && (
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold">Ajustes</h1>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-sm">
              <label className="block text-xs font-bold text-slate-400 uppercase mb-3">Limite Mensal de Gastos</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">R$</span>
                <input 
                  type="number"
                  value={settings.monthlyBudget}
                  onChange={(e) => setSettings(s => ({ ...s, monthlyBudget: Number(e.target.value) }))}
                  className="w-full bg-slate-50 dark:bg-slate-900 rounded-2xl py-3 pl-12 pr-4 font-bold border-none focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={exportToCSV}
                className="flex items-center justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50"
              >
                <div className="flex items-center gap-3">
                  <Download className="text-blue-500" size={20} />
                  <span className="font-medium">Exportar dados (.CSV)</span>
                </div>
              </button>

              <button 
                onClick={clearAllData}
                className="flex items-center justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 text-expense"
              >
                <div className="flex items-center gap-3">
                  <Trash2 size={20} />
                  <span className="font-medium">Limpar todos os dados</span>
                </div>
              </button>
            </div>

            <div className="mt-8 p-6 bg-slate-100 dark:bg-slate-800/50 rounded-3xl text-center">
              <p className="text-xs text-slate-400 font-medium">FinancePro v1.0.0</p>
              <p className="text-xs text-slate-400 mt-1">Desenvolvido com ❤️ para você.</p>
            </div>
          </div>
        )}
      </main>

      {/* FAB - Add Transaction */}
      <button 
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
      >
        <Plus size={32} />
      </button>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-around px-4 z-40">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'dashboard' ? 'text-primary' : 'text-slate-400'}`}
        >
          <LayoutDashboard size={22} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Início</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'history' ? 'text-primary' : 'text-slate-400'}`}
        >
          <HistoryIcon size={22} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Extrato</span>
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'settings' ? 'text-primary' : 'text-slate-400'}`}
        >
          <SettingsIcon size={22} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Ajustes</span>
        </button>
      </nav>

      {/* Form Modal */}
      {isFormOpen && (
        <TransactionForm 
          onSave={addTransaction} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;

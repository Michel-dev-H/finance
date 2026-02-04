
import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { CATEGORIES, ICON_MAP } from '../constants';
import { Transaction, TransactionType } from '../types';
import { parseBRLToNumber, formatCurrency } from '../utils/formatters';

interface TransactionFormProps {
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
  onClose: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onSave, onClose }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amountStr, setAmountStr] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('others');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const numValue = parseInt(value || '0', 10) / 100;
    setAmountStr(formatCurrency(numValue).replace('R$', '').trim());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseBRLToNumber(amountStr);
    if (amount <= 0 || !description) return;

    onSave({
      amount,
      description,
      type,
      categoryId,
      date
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Nova Transação</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Type Selector */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-700 rounded-2xl">
              <button
                type="button"
                onClick={() => setType('expense')}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  type === 'expense' 
                    ? 'bg-white dark:bg-slate-600 text-expense shadow-sm' 
                    : 'text-slate-500'
                }`}
              >
                Despesa
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  type === 'income' 
                    ? 'bg-white dark:bg-slate-600 text-income shadow-sm' 
                    : 'text-slate-500'
                }`}
              >
                Receita
              </button>
            </div>

            {/* Amount Input */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Valor</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
                <input
                  autoFocus
                  type="text"
                  inputMode="decimal"
                  value={amountStr}
                  onChange={handleAmountChange}
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 pl-12 pr-4 text-2xl font-bold focus:ring-2 focus:ring-primary outline-none transition-all"
                  placeholder="0,00"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Descrição</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-4 font-medium focus:ring-2 focus:ring-primary outline-none"
                placeholder="Ex: Aluguel, Supermercado..."
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Categoria</label>
              <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-2 scrollbar-thin">
                {CATEGORIES.map((cat) => {
                  const Icon = ICON_MAP[cat.icon];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        categoryId === cat.id 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-transparent bg-slate-50 dark:bg-slate-900 text-slate-400'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="text-[10px] mt-1 font-medium">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-4 font-medium focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
            >
              <Check size={20} />
              Salvar Transação
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TransactionForm;

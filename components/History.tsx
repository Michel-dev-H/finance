
import React from 'react';
import { Transaction } from '../types';
import { CATEGORIES, ICON_MAP } from '../constants';
import { formatCurrency, formatDate } from '../utils/formatters';
import { Trash2 } from 'lucide-react';

interface HistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ transactions, onDelete }) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="flex flex-col gap-4 pb-20">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-bold">Histórico</h1>
        <span className="text-sm text-slate-500">{transactions.length} itens</span>
      </div>

      <div className="space-y-3">
        {sortedTransactions.length > 0 ? (
          sortedTransactions.map((t) => {
            const category = CATEGORIES.find(c => c.id === t.categoryId);
            const Icon = ICON_MAP[category?.icon || 'PlusCircle'];
            
            return (
              <div 
                key={t.id} 
                className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 flex items-center gap-4 animate-in fade-in slide-in-from-right-4 duration-300"
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: category?.color || '#64748b' }}
                >
                  <Icon size={24} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{t.description}</h4>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{formatDate(t.date)}</p>
                </div>

                <div className="text-right">
                  <p className={`font-bold ${t.type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                  </p>
                  <button 
                    onClick={() => onDelete(t.id)}
                    className="p-1 text-slate-300 hover:text-expense transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-slate-100 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl">
            <p className="text-slate-400">Nenhuma transação encontrada</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;

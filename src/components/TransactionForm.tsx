import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Transaction } from '../types';

interface TransactionFormProps {
  type: 'income' | 'expense';
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void;
  onCancel: () => void;
}

const incomeCategories = ['Stipendio', 'Freelance', 'Investimenti', 'Affitto', 'Bonus', 'Altro'];
const expenseCategories = ['Casa', 'Cibo', 'Trasporti', 'Bollette', 'Salute', 'Istruzione', 'Svago', 'Vestiti', 'Altro'];

export default function TransactionForm({ type, onSubmit, onCancel }: TransactionFormProps) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories = type === 'income' ? incomeCategories : expenseCategories;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category || !date) return;

    onSubmit({
      type,
      amount: parseFloat(amount),
      category,
      description,
      date,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Importo (€)</Label>
        <Input
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className="bg-slate-900 border-slate-700 text-white text-lg font-bold mt-2"
          required
        />
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Categoria</Label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                category === cat
                  ? type === 'income'
                    ? 'bg-emerald-500 text-slate-900'
                    : 'bg-rose-500 text-white'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Descrizione</Label>
        <Input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Dettagli opzionali..."
          className="bg-slate-900 border-slate-700 text-white mt-2"
        />
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Data</Label>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-slate-900 border-slate-700 text-white mt-2"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3 pt-4">
        <Button
          type="button"
          onClick={onCancel}
          className="py-6 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold uppercase tracking-wider text-sm"
        >
          Annulla
        </Button>
        <Button
          type="submit"
          className={`py-6 font-black uppercase tracking-wider text-sm ${
            type === 'income'
              ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-900'
              : 'bg-rose-500 hover:bg-rose-600 text-white'
          }`}
        >
          Salva
        </Button>
      </div>
    </form>
  );
}
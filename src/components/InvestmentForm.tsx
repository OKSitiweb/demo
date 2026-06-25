import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Investment } from '../types';
import { calculateCompoundInterest } from '../utils/fileDatabase';

interface InvestmentFormProps {
  onSubmit: (investment: Omit<Investment, 'id'>) => void;
  onCancel: () => void;
}

const investmentTypes = ['Conto Deposito', 'Obbligazioni', 'Azioni', 'ETF', 'Fondi', 'Immobiliare', 'Criptovalute', 'Altro'];

export default function InvestmentForm({ onSubmit, onCancel }: InvestmentFormProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [initialAmount, setInitialAmount] = useState('');
  const [annualRate, setAnnualRate] = useState('');
  const [durationYears, setDurationYears] = useState('');
  const [compoundingFreq, setCompoundingFreq] = useState<'monthly' | 'quarterly' | 'annually'>('annually');
  const [startDate] = useState(new Date().toISOString().split('T')[0]);

  const previewValue = initialAmount && annualRate && durationYears
    ? calculateCompoundInterest(parseFloat(initialAmount), parseFloat(annualRate), parseInt(durationYears), compoundingFreq)
    : 0;

  const previewInterest = previewValue - (parseFloat(initialAmount) || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !type || !initialAmount || !annualRate || !durationYears) return;

    onSubmit({
      name,
      type,
      initialAmount: parseFloat(initialAmount),
      annualRate: parseFloat(annualRate),
      durationYears: parseInt(durationYears),
      compoundingFreq,
      startDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Nome Investimento</Label>
        <Input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Es. Fondo Pensione, ETF MSCI World..."
          className="bg-slate-900 border-slate-700 text-white mt-2"
          required
        />
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Tipo</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {investmentTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                type === t
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Capitale Iniziale (€)</Label>
          <Input
            type="number"
            step="0.01"
            min="0"
            value={initialAmount}
            onChange={(e) => setInitialAmount(e.target.value)}
            placeholder="10000"
            className="bg-slate-900 border-slate-700 text-white mt-2"
            required
          />
        </div>
        <div>
          <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Tasso Annuale (%)</Label>
          <Input
            type="number"
            step="0.1"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            placeholder="5.0"
            className="bg-slate-900 border-slate-700 text-white mt-2"
            required
          />
        </div>
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Durata (Anni)</Label>
        <Input
          type="number"
          min="1"
          value={durationYears}
          onChange={(e) => setDurationYears(e.target.value)}
          placeholder="10"
          className="bg-slate-900 border-slate-700 text-white mt-2"
          required
        />
      </div>

      <div>
        <Label className="text-slate-300 text-xs uppercase tracking-wider font-bold">Frequenza Capitalizzazione</Label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {[
            { value: 'monthly', label: 'Mensile' },
            { value: 'quarterly', label: 'Trimestrale' },
            { value: 'annually', label: 'Annuale' },
          ].map((freq) => (
            <button
              key={freq.value}
              type="button"
              onClick={() => setCompoundingFreq(freq.value as 'monthly' | 'quarterly' | 'annually')}
              className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                compoundingFreq === freq.value
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {freq.label}
            </button>
          ))}
        </div>
      </div>

      {previewValue > 0 && (
        <div className="bg-amber-900/20 border border-amber-800/30 rounded-xl p-4">
          <p className="text-amber-400 text-xs uppercase tracking-wider font-bold mb-2">Anteprima Interessi Composti</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-slate-500 text-xs">Interessi Maturati</p>
              <p className="text-emerald-400 font-bold text-lg">+{previewInterest.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs">Valore Finale</p>
              <p className="text-amber-300 font-bold text-lg">{previewValue.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })}</p>
            </div>
          </div>
        </div>
      )}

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
          className="py-6 bg-amber-500 hover:bg-amber-600 text-slate-900 font-black uppercase tracking-wider text-sm"
        >
          Salva
        </Button>
      </div>
    </form>
  );
}
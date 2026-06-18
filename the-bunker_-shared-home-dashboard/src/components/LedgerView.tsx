import React, { useState } from 'react';
import { LedgerEntry, Roomie } from '../types';

interface LedgerViewProps {
  ledger: LedgerEntry[];
  roomies: Roomie[];
  onAddBill: (bill: Omit<LedgerEntry, 'id' | 'isPaid'>) => void;
  onPayBill: (id: string) => void;
  onPayAllDebt: () => void;
}

export default function LedgerView({
  ledger,
  roomies,
  onAddBill,
  onPayBill,
  onPayAllDebt,
}: LedgerViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState<number>(50);
  const [payerId, setPayerId] = useState(roomies[0]?.id || '');

  // Calculate outstanding unpaid total
  const unpaidTotal = ledger
    .filter((item) => !item.isPaid)
    .reduce((sum, item) => sum + item.amount, 0);

  // Split outstanding debt equally
  const sharePerPerson = unpaidTotal / (roomies.length || 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || amount <= 0) return;
    onAddBill({
      title: title.trim(),
      amount,
      payerId,
      date: new Date().toISOString().split('T')[0],
    });
    setTitle('');
    setAmount(10);
    setShowForm(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-[3px] border-black pb-4">
        <div>
          <h2 className="font-mono text-2xl font-bold uppercase text-black">HOUSE LEDGER</h2>
          <p className="text-gray-500 font-mono text-xs">Track shared house utilities, grocery bills, and split balances.</p>
        </div>

        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-electric-yellow border-[3px] border-black px-4 py-2 font-mono text-xs font-bold uppercase neo-shadow active-press flex items-center gap-1 cursor-pointer hover:bg-[#FFFF33]"
        >
          <span className="material-symbols-outlined text-sm font-bold">{showForm ? 'close' : 'add'}</span>
          {showForm ? 'Close Form' : 'Log New Shared Bill'}
        </button>
      </div>

      {/* Stats Bento boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Outstanding Debt */}
        <div className="md:col-span-2 bg-black text-white p-6 border-[3px] border-black neo-shadow flex flex-col justify-between">
          <div className="space-y-1">
            <span className="font-mono text-xs font-bold uppercase text-electric-yellow">Outstanding Household Bills</span>
            <p className="font-mono text-3xl font-bold">
              ${unpaidTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6">
            <p className="font-mono text-xs opacity-80 max-w-sm">
              Bills splits are calculated equally among the {roomies.length} housemates.
            </p>
            {unpaidTotal > 0 && (
              <button 
                onClick={onPayAllDebt}
                className="bg-electric-yellow text-black border-[3px] border-black px-4 py-2 font-mono text-xs font-bold uppercase active-press cursor-pointer hover:bg-[#FFFF33] shrink-0"
              >
                PAY ALL BILLS
              </button>
            )}
          </div>
        </div>

        {/* Individual Share */}
        <div className="bg-white border-[3px] border-black p-6 neo-shadow flex flex-col justify-between text-black">
          <div>
            <span className="font-mono text-xs font-bold uppercase text-gray-500">Your Share of Debt</span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-black mt-1">
              ${sharePerPerson.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <p className="font-mono text-[10px] text-gray-400 mt-4 uppercase">
            Per housemate: ${sharePerPerson.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Bill creation form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
          <h3 className="font-mono font-bold uppercase text-md text-black border-b-[2px] border-black pb-2">
            LOG BILL DETAILS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Bill Title / Description</label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g. Electricity bill"
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>
            <div>
              <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Total Cost ($ USD)</label>
              <input 
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>
            <div>
              <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Paid By</label>
              <select 
                value={payerId}
                onChange={(e) => setPayerId(e.target.value)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
              >
                {roomies.map((roomie) => (
                  <option key={roomie.id} value={roomie.id}>
                    {roomie.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-electric-yellow border-[3px] border-black py-3 font-mono text-sm font-bold uppercase neo-shadow active-press cursor-pointer hover:bg-[#FFFF33]"
          >
            RECORD BILL SPLIT
          </button>
        </form>
      )}

      {/* Bills Log Collection */}
      <div className="bg-white border-[3px] border-black neo-shadow">
        <div className="p-4 border-b-[3px] border-black bg-cream flex justify-between items-center">
          <h3 className="font-mono font-bold uppercase text-sm text-black">ALL BILLED UTILITIES</h3>
          <span className="font-mono text-xs text-gray-500 font-bold uppercase">{ledger.length} total entries</span>
        </div>

        <div className="divide-y-[2px] divide-black">
          {ledger.map((entry) => {
            const payer = roomies.find((r) => r.id === entry.payerId);
            return (
              <div key={entry.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white hover:bg-cream/40 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Icon or visual */}
                  <div className={`w-12 h-12 border-[2px] border-black flex items-center justify-center shrink-0 ${
                    entry.isPaid ? 'bg-gray-100 text-gray-400' : 'bg-electric-yellow/20 text-black'
                  }`}>
                    <span className="material-symbols-outlined font-bold">
                      {entry.isPaid ? 'check_circle' : 'receipt_long'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className={`font-mono font-bold text-sm uppercase leading-tight ${
                      entry.isPaid ? 'line-through text-gray-400' : 'text-black'
                    }`}>
                      {entry.title}
                    </h4>
                    <p className="font-mono text-[11px] text-gray-500">
                      Amount: <span className="text-black font-bold font-mono">${entry.amount.toFixed(2)}</span> &bull; 
                      Paid by <span className="font-bold text-black">{payer?.name || 'Unknown'}</span> on {entry.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {entry.isPaid ? (
                    <span className="border-[2px] border-black bg-gray-100 text-gray-400 px-2 py-1 font-mono text-[10px] font-bold uppercase">
                      SETTLED
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="border-[2px] border-black bg-red-100 text-red-600 px-2 py-1 font-mono text-[10px] font-bold uppercase animate-pulse">
                        UNPAID
                      </span>
                      <button 
                        onClick={() => onPayBill(entry.id)}
                        className="bg-white border-[2px] border-black px-3 py-1 font-mono text-xs font-bold uppercase hover:bg-electric-yellow active-press cursor-pointer"
                      >
                        Settle
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {ledger.length === 0 && (
            <div className="p-8 text-center text-gray-400 font-mono text-sm font-bold uppercase">
              No bills recorded. Complete household joy!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

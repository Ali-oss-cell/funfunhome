import React, { useState } from 'react';
import { Bylaw, Roomie } from '../types';

interface RulesViewProps {
  bylaws: Bylaw[];
  roomies: Roomie[];
  onAddBylaw: (bylaw: Omit<Bylaw, 'id' | 'votes' | 'isActive' | 'date'>) => void;
  onVoteBylaw: (id: string, amount: number) => void;
  onToggleActiveBylaw: (id: string) => void;
}

export default function RulesView({
  bylaws,
  roomies,
  onAddBylaw,
  onVoteBylaw,
  onToggleActiveBylaw,
}: RulesViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [addedById, setAddedById] = useState(roomies[0]?.id || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onAddBylaw({
      title: title.trim(),
      description: description.trim(),
      addedById,
    });
    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  const activeBylaws = bylaws.filter((b) => b.isActive);
  const proposedBylaws = bylaws.filter((b) => !b.isActive);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-[3px] border-black pb-4">
        <div>
          <h2 className="font-mono text-2xl font-bold uppercase text-black">HOUSE BYLAWS</h2>
          <p className="text-gray-500 font-mono text-xs">Establish the household constitution and vote on dynamic rules.</p>
        </div>

        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-electric-yellow border-[3px] border-black px-4 py-2 font-mono text-xs font-bold uppercase neo-shadow active-press flex items-center gap-1 cursor-pointer hover:bg-[#FFFF33]"
        >
          <span className="material-symbols-outlined text-sm font-bold">{showForm ? 'close' : 'add'}</span>
          {showForm ? 'Cancel Bylaw' : 'Propose New Bylaw'}
        </button>
      </div>

      {/* Bylaw Proposition Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
          <h3 className="font-mono font-bold uppercase text-md text-black border-b-[2px] border-black pb-2">
            PROPOSE A CONSTITUTIONAL RULE
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Bylaw Rule Summary</label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g. Clean the air fryer after every usage"
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Proposed By</label>
              <select 
                value={addedById}
                onChange={(e) => setAddedById(e.target.value)}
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

          <div>
            <label className="block font-mono font-bold text-xs uppercase mb-1 text-black">Detailed Directive Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide context, penalties, or details of why this rule is vital..."
              rows={3}
              className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#c0eaeb] hover:bg-[#a4cece] text-black border-[3px] border-black py-3 font-mono text-sm font-bold uppercase neo-shadow active-press cursor-pointer"
          >
            PROPOSE PROTOCOL
          </button>
        </form>
      )}

      {/* Active Rules list */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-black font-bold text-xl">gavel</span>
          <h3 className="font-mono font-bold text-lg uppercase text-black">
            ACTIVE CONSTITUTION ({activeBylaws.length} ACTIVE)
          </h3>
          <div className="h-[2px] flex-grow bg-black"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeBylaws.map((bylaw) => {
            const addedBy = roomies.find((r) => r.id === bylaw.addedById);
            return (
              <div 
                key={bylaw.id} 
                className="bg-white border-[3px] border-black p-6 neo-shadow flex flex-col justify-between"
                id={`bylaw-card-${bylaw.id}`}
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h4 className="font-mono font-bold text-md uppercase leading-tight text-black">
                      {bylaw.title}
                    </h4>
                    
                    {/* Votes score */}
                    <div className="flex items-center gap-1 shrink-0 bg-electric-yellow border-[2px] border-black px-2 py-0.5 font-mono text-xs font-bold text-black shadow-xs">
                      {bylaw.votes} VOTES
                    </div>
                  </div>

                  <p className="text-gray-600 text-xs font-mono leading-relaxed mb-4">
                    {bylaw.description}
                  </p>
                </div>

                <div className="border-t-[2px] border-black pt-4 flex justify-between items-center text-xs font-mono">
                  <span className="text-gray-400">
                    Bylaw proposed by <strong className="text-black uppercase font-mono">{addedBy?.name || 'HOUSE'}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Voting */}
                    <button 
                      onClick={() => onVoteBylaw(bylaw.id, 1)}
                      className="w-7 h-7 border-[2px] border-black bg-cream hover:bg-green-100 flex items-center justify-center font-bold text-green-700 active-press cursor-pointer text-xs"
                      title="Vote Up"
                    >
                      ▲
                    </button>
                    
                    <button 
                      onClick={() => onVoteBylaw(bylaw.id, -1)}
                      className="w-7 h-7 border-[2px] border-black bg-cream hover:bg-red-100 flex items-center justify-center font-bold text-red-600 active-press cursor-pointer text-xs"
                      title="Vote Down"
                    >
                      ▼
                    </button>

                    <button 
                      onClick={() => onToggleActiveBylaw(bylaw.id)}
                      className="border-[2px] border-black px-2 py-1 bg-gray-100 hover:bg-black hover:text-white font-mono text-[9px] font-bold uppercase active-press cursor-pointer ml-1"
                      title="Deactivate rule into proposal state"
                    >
                      Suspend
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Proposed Suspended Proposals */}
      {proposedBylaws.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-gray-400 text-xl font-bold">hourglass_empty</span>
            <h3 className="font-mono font-bold text-md uppercase text-gray-500">
              PROPOSED RULES / UNDER DISCUSSION ({proposedBylaws.length} PROSPECTIVE)
            </h3>
            <div className="h-[2px] flex-grow bg-gray-300"></div>
          </div>

          <div className="bg-white border-[3px] border-black divide-y-[2px] divide-black neo-shadow">
            {proposedBylaws.map((bylaw) => (
              <div key={bylaw.id} className="p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/60">
                <div className="space-y-1 max-w-xl">
                  <h4 className="font-mono font-bold text-sm uppercase text-gray-700 leading-tight">
                    {bylaw.title}
                  </h4>
                  <p className="text-gray-500 text-xs font-mono">{bylaw.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-bold text-gray-500">{bylaw.votes} housemates agreed</span>
                  <button 
                    onClick={() => onToggleActiveBylaw(bylaw.id)}
                    className="bg-electric-yellow text-black border-[2px] border-black px-3 py-1 font-mono text-xs font-bold uppercase active-press cursor-pointer hover:bg-yellow-300"
                  >
                    Activate Rule
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

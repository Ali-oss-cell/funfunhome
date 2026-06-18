import React, { useState } from 'react';
import { Chore, Roomie } from '../types';

interface ChoresViewProps {
  chores: Chore[];
  roomies: Roomie[];
  onAddChore: (chore: Omit<Chore, 'id' | 'isCompleted'>) => void;
  onToggleCompleteChore: (id: string) => void;
  onDeleteChore: (id: string) => void;
  onOpenSkipRequest: (skipId: string) => void;
}

export default function ChoresView({
  chores,
  roomies,
  onAddChore,
  onToggleCompleteChore,
  onDeleteChore,
  onOpenSkipRequest,
}: ChoresViewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed'>('active');
  
  // Form submission state
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [assignedToId, setAssignedToId] = useState(roomies[0]?.id || '');
  const [reward, setReward] = useState(100);
  const [dueText, setDueText] = useState('Due tomorrow');
  const [category, setCategory] = useState('Daily routine');
  const [icon, setIcon] = useState('schedule');
  const [isPriority, setIsPriority] = useState(false);

  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddChore({
      title: title.toUpperCase(),
      dueText,
      assignedToId,
      reward,
      icon,
      category,
      isPriority,
    });
    // Reset form
    setTitle('');
    setIsPriority(false);
    setShowForm(false);
  };

  // Icons list for custom selection
  const SELECTABLE_ICONS = [
    { value: 'schedule', label: 'Clock/Schedule' },
    { value: 'shopping_cart', label: 'Cart/Groceries' },
    { value: 'delete', label: 'Trash/Recycle' },
    { value: 'cleaning_services', label: 'Vaccum/Sweep' },
    { value: 'mop', label: 'Mop/Water' },
    { value: 'kitchen', label: 'Cooking/Kitchen' },
    { value: 'local_laundry_service', label: 'Laundry/Sheets' },
  ];

  const filteredChores = chores.filter((item) => {
    if (activeTab === 'active') return !item.isCompleted;
    if (activeTab === 'completed') return item.isCompleted;
    return true;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-[3px] border-black pb-4">
        <div>
          <h2 className="font-mono text-2xl font-bold uppercase text-black">HOUSE CHORES</h2>
          <p className="text-gray-500 font-mono text-xs">Simulate your shared household duties and consensus skip requests.</p>
        </div>
        
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-electric-yellow border-[3px] border-black px-4 py-2 font-mono text-xs font-bold uppercase neo-shadow active-press flex items-center gap-1 cursor-pointer hover:bg-[#FFFF33]"
        >
          <span className="material-symbols-outlined text-sm font-bold">{showForm ? 'close' : 'add'}</span>
          {showForm ? 'Cancel Creation' : 'New Custom Chore'}
        </button>
      </div>

      {/* Quick Add Chore Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border-[3px] border-black p-6 neo-shadow space-y-4">
          <h3 className="font-mono font-bold uppercase text-md text-black border-b-[2px] border-black pb-2">
            PROPOSE NEW CHORE
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Title */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                CHORE TITLE (E.g. Clean the Kitchen Sink)
              </label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="CLEAN OUT REFRIGERATOR"
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm placeholder-gray-400 focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>

            {/* Assigned roommate */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                ASSIGNED HOUSEMATE
              </label>
              <select 
                value={assignedToId}
                onChange={(e) => setAssignedToId(e.target.value)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
              >
                {roomies.map((roomie) => (
                  <option key={roomie.id} value={roomie.id}>
                    {roomie.name} {roomie.isCurrentUser ? '(YOU)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Reward Points */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                REWARD POINTS
              </label>
              <input 
                type="number"
                min="10"
                max="1000"
                value={reward}
                onChange={(e) => setReward(parseInt(e.target.value) || 0)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>

            {/* Due frequency */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                DUE / FREQUENCY TEXT
              </label>
              <input 
                type="text"
                value={dueText}
                onChange={(e) => setDueText(e.target.value)}
                placeholder="due today, 2h, Weekly Run"
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
                required
              />
            </div>

            {/* Category selection */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                CATEGORY
              </label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
              >
                <option value="Daily routine">Daily routine</option>
                <option value="Weekly Run">Weekly Run</option>
                <option value="Monthly chore">Monthly chore</option>
                <option value="One-off task">One-off task</option>
              </select>
            </div>

            {/* Icon selection */}
            <div>
              <label className="block font-mono font-bold text-xs uppercase text-black mb-1">
                VISUAL ICON
              </label>
              <select 
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full bg-white border-[3px] border-black p-2 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-hidden"
              >
                {SELECTABLE_ICONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 py-2">
            <input 
              type="checkbox"
              id="isPriorityChore"
              checked={isPriority}
              onChange={(e) => setIsPriority(e.target.checked)}
              className="w-5 h-5 border-[3px] border-black text-black focus:ring-0 cursor-pointer"
            />
            <label htmlFor="isPriorityChore" className="font-mono font-bold text-xs uppercase text-black select-none cursor-pointer">
              Mark as 🔥 HIGH PRIORITY (adds PRIORITY badge overlay)
            </label>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#c0eaeb] hover:bg-teal-200 border-[3px] border-black py-3 font-mono text-sm font-bold uppercase neo-shadow active-press cursor-pointer"
          >
            CREATE TASK
          </button>
        </form>
      )}

      {/* Tabs */}
      <div className="flex gap-2">
        {(['active', 'completed', 'all'] as const).map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 border-[3px] border-black font-mono text-xs font-bold uppercase neo-shadow active-press cursor-pointer ${
              activeTab === tab 
                ? 'bg-electric-yellow text-black' 
                : 'bg-white text-gray-400 hover:text-black'
            }`}
          >
            {tab} tasks
          </button>
        ))}
      </div>

      {/* Chores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredChores.map((chore) => {
          const assignee = roomies.find((r) => r.id === chore.assignedToId);
          return (
            <div 
              key={chore.id} 
              className={`border-[3px] border-black p-6 neo-shadow relative flex flex-col justify-between ${
                chore.isCompleted ? 'bg-gray-100 opacity-75' : 'bg-white'
              }`}
              id={`chore-detailed-card-${chore.id}`}
            >
              {/* Completed overlay */}
              {chore.isCompleted && (
                <div className="absolute top-2 right-2 bg-green-700 text-white px-2 py-0.5 font-mono text-[9px] font-bold z-10 rounded-xs">
                  COMPLETED
                </div>
              )}

              {chore.isPriority && !chore.isCompleted && (
                <div className="absolute -top-3 -right-3 bg-black text-white px-2 py-0.5 transform rotate-6 font-mono text-[10px] font-bold z-10">
                  PRIORITY
                </div>
              )}

              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-gray-500 font-mono text-xs font-bold uppercase">
                      <span className="material-symbols-outlined text-xs font-bold">
                        {chore.icon}
                      </span> 
                      {chore.dueText || chore.category}
                    </div>
                    <h3 className={`font-mono font-bold text-lg uppercase leading-tight ${
                      chore.isCompleted ? 'line-through text-gray-400' : 'text-black'
                    }`}>
                      {chore.title}
                    </h3>
                  </div>

                  <div className="w-14 h-14 border-[3px] border-black overflow-hidden shrink-0 bg-cream">
                    {assignee ? (
                      <img 
                        alt={assignee.name} 
                        className={`w-full h-full object-cover grayscale transition-transform ${
                          chore.isCompleted ? 'opacity-40' : 'hover:grayscale-0'
                        }`}
                        src={assignee.avatarUrl}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <span className="material-symbols-outlined text-gray-500">person</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 text-sm font-mono mb-4">
                  Assigned to <span className="font-bold text-black">{assignee?.name || 'Unassigned'}</span>. Reward: <span className="text-green-700 font-bold">+{chore.reward} PTS</span>.
                </p>
              </div>

              {/* Actions Footer */}
              <div className="mt-4 pt-4 border-t-[2px] border-black flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => onToggleCompleteChore(chore.id)}
                  className={`flex-1 border-[3px] border-black py-2.5 font-mono text-xs font-bold uppercase neo-shadow active-press cursor-pointer flex items-center justify-center gap-1 text-black ${
                    chore.isCompleted ? 'bg-gray-200 hover:bg-gray-300' : 'bg-[#c0eaeb] hover:bg-teal-200'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {chore.isCompleted ? 'undo' : 'check_circle'}
                  </span>
                  {chore.isCompleted ? 'Mark Active' : 'Complete Task'}
                </button>

                {!chore.isCompleted && (
                  <button 
                    onClick={() => onOpenSkipRequest(chore.skipRequestId || 'skip-instant')}
                    className="flex-1 bg-white hover:bg-yellow-50 text-[#626200] border-[3px] border-black py-2.5 font-mono text-xs font-bold uppercase neo-shadow active-press cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">fast_forward</span>
                    Skip (Consensus)
                  </button>
                )}

                <button 
                  onClick={() => onDeleteChore(chore.id)}
                  className="bg-transparent border-[3px] border-transparent text-gray-400 hover:text-red-600 hover:border-red-600 px-3 py-1 font-mono text-xs font-bold uppercase active-press cursor-pointer transition-all flex items-center justify-center"
                  title="Remove chore"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredChores.length === 0 && (
        <div className="bg-white border-[3px] border-black p-12 text-center neo-shadow">
          <span className="material-symbols-outlined text-4xl mb-2 text-gray-400">hourglass_empty</span>
          <p className="font-mono font-bold uppercase text-black">No chores match filter.</p>
        </div>
      )}
    </div>
  );
}

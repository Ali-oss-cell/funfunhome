import { Roomie, Chore, SkipRequest } from '../types';

interface DashboardViewProps {
  roomies: Roomie[];
  chores: Chore[];
  skipRequests: SkipRequest[];
  onSelectTab: (tab: string) => void;
  onOpenSkipRequest: (skipId: string) => void;
  onCompleteChore: (choreId: string) => void;
  onOpenAddRoomie: () => void;
  houseDebt: number;
  onPayAllDebt: () => void;
  activeBylawsCount: number;
}

export default function DashboardView({
  roomies,
  chores,
  skipRequests,
  onSelectTab,
  onOpenSkipRequest,
  onCompleteChore,
  onOpenAddRoomie,
  houseDebt,
  onPayAllDebt,
  activeBylawsCount,
}: DashboardViewProps) {
  // Filters to today's active chores (not completed)
  const activeChores = chores.filter((item) => !item.isCompleted);
  
  return (
    <div className="space-y-10 animate-fade-in">
      {/* Roomies Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-mono text-xl sm:text-2xl font-bold uppercase border-b-[5px] border-electric-yellow inline-block text-black">
            ROOMIES
          </h2>
          <button 
            onClick={() => onSelectTab('settings')}
            className="font-mono font-bold text-xs sm:text-sm uppercase text-gray-500 hover:text-black transition-colors flex items-center gap-1 cursor-pointer"
          >
            View All <span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
          </button>
        </div>
        
        {/* Horizontal draggable items */}
        <div className="flex overflow-x-auto pb-4 gap-6 snap-x no-scrollbar">
          {roomies.map((roomie) => (
            <div 
              key={roomie.id} 
              className="flex-shrink-0 w-40 snap-start group cursor-pointer"
              id={`roomie-dashboard-card-${roomie.id}`}
            >
              <div className="w-40 h-48 bg-white border-[3px] border-black neo-shadow transition-all group-hover:bg-electric-yellow active-press flex flex-col items-center justify-center p-4">
                <img 
                  alt={roomie.name} 
                  className="w-24 h-24 mb-3 border-2 border-black rounded-full shadow-xs object-cover grayscale bg-cream"
                  src={roomie.avatarUrl}
                />
                <div className="text-center w-full">
                  <p className="font-mono font-bold text-sm uppercase leading-tight truncate px-1">
                    {roomie.name}
                  </p>
                  <p className="font-mono text-xs font-bold text-gray-500 group-hover:text-black">
                    {roomie.points >= 1000 ? `${(roomie.points / 1000).toFixed(1)}K` : roomie.points} PTS
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {/* Add New Roomie trigger */}
          <div className="flex-shrink-0 w-40 snap-start">
            <div 
              onClick={onOpenAddRoomie}
              className="w-40 h-48 bg-[#F5F5F0] border-[3px] border-black border-dashed flex flex-col items-center justify-center p-4 group cursor-pointer hover:border-solid hover:bg-white transition-all"
              id="invite-roomie-card"
            >
              <div className="w-12 h-12 rounded-full border-[2px] border-black flex items-center justify-center mb-2 group-hover:bg-electric-yellow transition-colors">
                <span className="material-symbols-outlined text-black font-bold">add</span>
              </div>
              <p className="font-mono font-bold text-xs uppercase text-gray-500">Invite</p>
            </div>
          </div>
        </div>
      </section>

      {/* Today Chores Section */}
      <section>
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-mono text-xl sm:text-2xl font-bold uppercase text-black shrink-0">
            TODAY'S CHORES
          </h2>
          <div className="h-[3px] flex-grow bg-black"></div>
          <div className="bg-black text-white px-3 py-1 font-mono text-xs font-bold uppercase shrink-0">
            {activeChores.length} ACTIVE
          </div>
        </div>

        {activeChores.length === 0 ? (
          <div className="bg-white border-[3px] border-black p-8 text-center neo-shadow">
            <span className="material-symbols-outlined text-4xl mb-2 text-gray-400">task_alt</span>
            <p className="font-mono font-bold uppercase text-black">All clean! No active tasks for today.</p>
            <button 
              onClick={() => onSelectTab('chores')}
              className="mt-4 bg-electric-yellow border-[3px] border-black px-4 py-2 font-mono font-bold text-xs uppercase neo-shadow active-press cursor-pointer"
            >
              Create A Chore
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeChores.map((chore) => {
              const assignee = roomies.find((r) => r.id === chore.assignedToId);
              
              return (
                <div 
                  key={chore.id} 
                  className="bg-white border-[3px] border-black p-6 neo-shadow relative group flex flex-col justify-between"
                  id={`dashboard-chore-card-${chore.id}`}
                >
                  {/* Priority Label */}
                  {chore.isPriority && (
                    <div className="absolute -top-3 -right-3 bg-black text-white px-2 py-0.5 transform rotate-6 font-mono text-[10px] font-bold z-10">
                      PRIORITY
                    </div>
                  )}

                  <div>
                    {/* Header line */}
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-gray-500 font-mono text-xs font-bold uppercase">
                          <span className="material-symbols-outlined text-xs font-bold">
                            {chore.icon}
                          </span> 
                          {chore.dueText || chore.category}
                        </div>
                        <h3 className="font-mono font-bold text-lg uppercase leading-tight text-black">
                          {chore.title}
                        </h3>
                      </div>
                      
                      {/* Assignee Avatar */}
                      <div className="w-14 h-14 border-[3px] border-black overflow-hidden shrink-0 bg-cream shadow-xs">
                        {assignee ? (
                          <img 
                            alt={assignee.name} 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-transform group-hover:scale-105"
                            src={assignee.avatarUrl}
                            title={assignee.name}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-200">
                            <span className="material-symbols-outlined text-gray-500 text-lg">person</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm font-mono mb-4">
                      Assigned to <span className="font-bold text-black">{assignee?.name || 'Unassigned'}</span>. Reward: <span className="text-black font-bold">{chore.reward} PTS</span>.
                    </p>
                  </div>

                  {/* Buttons logic */}
                  <div className="mt-auto">
                    {chore.skipRequestId ? (
                      <button 
                        onClick={() => onOpenSkipRequest(chore.skipRequestId!)}
                        className="w-full bg-electric-yellow border-[3px] border-black py-3 font-mono text-sm font-bold uppercase neo-shadow active-press hover:bg-[#FFFF33] flex items-center justify-center gap-2 cursor-pointer text-black"
                      >
                        SKIP REQUEST <span className="text-xs font-mono font-bold text-gray-600 block sm:inline">(AWAITING INTERACTIVE CONSENSUS)</span>
                      </button>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button 
                          onClick={() => onCompleteChore(chore.id)}
                          className="w-full bg-[#c0eaeb] hover:bg-teal-200 border-[3px] border-black py-3 font-mono text-xs font-bold uppercase neo-shadow active-press cursor-pointer text-black text-center"
                        >
                          COMPLETE TASK
                        </button>
                        
                        <button 
                          onClick={() => {
                            // Automatically start skip request protocol!
                            onOpenSkipRequest('skip-instant'); // Simulated instant skip modal
                          }}
                          className="w-full bg-white hover:bg-red-50 border-[3px] border-black py-3 font-mono text-xs font-bold uppercase neo-shadow active-press cursor-pointer text-[#626200] text-center"
                        >
                          SKIP TASK <span className="text-[10px] text-gray-500 block sm:inline">(COSTS 500 PTS)</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bento Stats & Rules Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* House Debt Card */}
        <div 
          className="md:col-span-2 bg-black text-white p-6 sm:p-8 border-[3px] border-black neo-shadow"
          id="house-debt-bento-card"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 h-full">
            <div className="space-y-2">
              <h4 className="font-mono text-md font-bold uppercase text-electric-yellow">
                HOUSE DEBT
              </h4>
              <p className="font-mono text-3xl sm:text-4xl font-bold tracking-tight leading-none">
                ${houseDebt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="font-mono text-xs opacity-75 max-w-sm">
                Total outstanding shared bills that need tracking and split payment in the household.
              </p>
            </div>
            
            <div className="flex gap-3 w-full sm:w-auto shrink-0 justify-end">
              <button 
                onClick={() => onSelectTab('ledger')}
                className="bg-transparent text-white border-[3px] border-white hover:bg-white hover:text-black px-4 py-2 font-mono text-xs font-bold uppercase active-press cursor-pointer"
              >
                LEDGER
              </button>
              
              {houseDebt > 0 && (
                <button 
                  onClick={onPayAllDebt}
                  className="bg-white text-black hover:bg-electric-yellow px-4 py-2 border-[3px] border-black font-mono text-xs font-bold uppercase active-press cursor-pointer"
                >
                  PAY ALL
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Rules Card links */}
        <div 
          onClick={() => onSelectTab('rules')}
          className="bg-electric-yellow border-[3px] border-black p-6 sm:p-8 neo-shadow flex flex-col justify-center items-center text-center cursor-pointer hover:bg-yellow-300 transition-colors active-press group"
          id="rules-bento-card"
        >
          <span className="material-symbols-outlined text-5xl mb-3 text-black font-bold group-hover:scale-110 transition-transform">
            gavel
          </span>
          <h4 className="font-mono text-lg font-bold uppercase text-black">
            RULES
          </h4>
          <p className="font-mono text-xs font-bold text-gray-700 uppercase mt-1">
            {activeBylawsCount} Active Bylaws
          </p>
        </div>
      </section>
    </div>
  );
}
